const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8" }
});
const now = () => new Date().toISOString();
const id = () => crypto.randomUUID();

function cors(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "").split(",").map(x => x.trim());
  return {
    "access-control-allow-origin": allowed.includes("*") || allowed.includes(origin) ? (allowed.includes("*") ? "*" : origin) : "null",
    "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS",
    "access-control-allow-headers": "Content-Type,Authorization",
    "access-control-max-age": "86400",
    "vary": "Origin"
  };
}
function response(data, request, env, status=200) {
  const headers = cors(request, env);
  headers["content-type"] = "application/json; charset=utf-8";
  return new Response(JSON.stringify(data), {status, headers});
}
function authorized(request, env) {
  if (!env.FORGE_ACCESS_TOKEN) return false;
  return request.headers.get("Authorization") === `Bearer ${env.FORGE_ACCESS_TOKEN}`;
}
async function audit(env, action, resource, outcome, detail="") {
  if (!env.DB) return;
  await env.DB.prepare("INSERT INTO audit_events (id,action,resource,outcome,detail,created_at) VALUES (?,?,?,?,?,?)")
    .bind(id(), action, resource || null, outcome, String(detail).slice(0,500), now()).run();
}
async function providerChat(body, env) {
  const messages = Array.isArray(body.messages) ? body.messages.slice(-30) : [];
  if (!messages.length) throw new Error("Add at least one message.");
  const requested = body.provider || "auto";
  const providers = [];
  if ((requested === "auto" || requested === "workers-ai") && env.AI) providers.push("workers-ai");
  if ((requested === "auto" || requested === "openai") && env.OPENAI_API_KEY) providers.push("openai");
  if ((requested === "auto" || requested === "anthropic") && env.ANTHROPIC_API_KEY) providers.push("anthropic");
  if (requested !== "auto" && !providers.length) throw new Error(`The ${requested} provider is not configured on the server.`);
  if (!providers.length) throw new Error("No provider is configured. Add a Workers AI binding or server-side provider secret.");
  const errors = [];
  for (const provider of providers) {
    try {
      if (provider === "workers-ai") {
        const model = body.model || "@cf/meta/llama-3.1-8b-instruct";
        const result = await env.AI.run(model, {messages});
        return {provider, model, text: result.response || result.output_text || JSON.stringify(result)};
      }
      if (provider === "openai") {
        const model = body.model || "gpt-4o-mini";
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
          method:"POST", headers:{Authorization:`Bearer ${env.OPENAI_API_KEY}`,"content-type":"application/json"},
          body:JSON.stringify({model,messages,temperature:0.2})
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error?.message || `OpenAI HTTP ${r.status}`);
        return {provider,model,text:data.choices?.[0]?.message?.content || ""};
      }
      if (provider === "anthropic") {
        const model = body.model || "claude-3-5-haiku-latest";
        const system = messages.filter(m=>m.role==="system").map(m=>m.content).join("\n");
        const turns = messages.filter(m=>m.role!=="system").map(m=>({role:m.role==="assistant"?"assistant":"user",content:m.content}));
        const r = await fetch("https://api.anthropic.com/v1/messages", {
          method:"POST",headers:{"x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","content-type":"application/json"},
          body:JSON.stringify({model,max_tokens:4096,system,messages:turns})
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error?.message || `Anthropic HTTP ${r.status}`);
        return {provider,model,text:(data.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n")};
      }
    } catch (error) { errors.push(`${provider}: ${error.message}`); }
  }
  throw new Error(`All configured providers failed. ${errors.join(" | ")}`);
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null,{status:204,headers:cors(request,env)});
    const url = new URL(request.url);
    if (url.pathname === "/api/health") return response({ok:true,app:"NEXORA FORGE API",time:now(),database:!!env.DB,workersAI:!!env.AI},request,env);
    if (!url.pathname.startsWith("/api/")) return response({error:"Not found"},request,env,404);
    if (!authorized(request,env)) return response({error:"Unauthorized. Configure FORGE_ACCESS_TOKEN and send it as a bearer token."},request,env,401);
    try {
      if (url.pathname === "/api/providers" && request.method === "GET") {
        return response({providers:[
          {id:"workers-ai",configured:!!env.AI,freeTierCandidate:true},
          {id:"openai",configured:!!env.OPENAI_API_KEY,freeTierCandidate:false},
          {id:"anthropic",configured:!!env.ANTHROPIC_API_KEY,freeTierCandidate:false}
        ]},request,env);
      }
      if (url.pathname === "/api/chat" && request.method === "POST") {
        const body=await request.json();
        const result=await providerChat(body,env);
        await audit(env,"model.chat",result.provider,"success",result.model);
        return response(result,request,env);
      }
      if (url.pathname === "/api/tasks" && request.method === "GET") {
        const rows=await env.DB.prepare("SELECT id,title,mode,status,provider,model,result_text,error_text,created_at,updated_at FROM tasks ORDER BY updated_at DESC LIMIT 100").all();
        return response({tasks:rows.results||[]},request,env);
      }
      if (url.pathname === "/api/tasks" && request.method === "POST") {
        const body=await request.json();
        if (!body.title || !String(body.title).trim()) return response({error:"Task title is required."},request,env,400);
        const taskId=id(), timestamp=now();
        await env.DB.prepare("INSERT INTO tasks (id,title,mode,status,messages_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?)")
          .bind(taskId,String(body.title).slice(0,300),body.mode||"build","queued",JSON.stringify(body.messages||[]),timestamp,timestamp).run();
        await audit(env,"task.create",taskId,"success",body.mode||"build");
        return response({id:taskId,status:"queued",created_at:timestamp},request,env,201);
      }
      const taskMatch=url.pathname.match(/^\/api\/tasks\/([\w-]+)$/);
      if (taskMatch && request.method === "GET") {
        const task=await env.DB.prepare("SELECT * FROM tasks WHERE id=?").bind(taskMatch[1]).first();
        return task?response(task,request,env):response({error:"Task not found"},request,env,404);
      }
      if (taskMatch && request.method === "DELETE") {
        await env.DB.prepare("DELETE FROM tasks WHERE id=?").bind(taskMatch[1]).run();
        await audit(env,"task.delete",taskMatch[1],"success");
        return response({deleted:true},request,env);
      }
      if (url.pathname === "/api/mcp/servers" && request.method === "GET") {
        const rows=await env.DB.prepare("SELECT id,name,endpoint,transport,enabled,allowed_tools_json,created_at,updated_at FROM mcp_servers ORDER BY created_at DESC").all();
        return response({servers:rows.results||[]},request,env);
      }
      if (url.pathname === "/api/mcp/servers" && request.method === "POST") {
        const body=await request.json();
        if (!body.name || !/^https:\/\//i.test(body.endpoint||"")) return response({error:"A name and HTTPS endpoint are required."},request,env,400);
        const sid=id(), timestamp=now();
        await env.DB.prepare("INSERT INTO mcp_servers (id,name,endpoint,transport,enabled,allowed_tools_json,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)")
          .bind(sid,String(body.name).slice(0,80),body.endpoint,body.transport||"streamable-http",0,JSON.stringify(body.allowedTools||[]),timestamp,timestamp).run();
        await audit(env,"mcp.register",sid,"pending-approval",body.name);
        return response({id:sid,enabled:false,message:"Registered disabled. Review permissions before enabling tool execution."},request,env,201);
      }
      if (url.pathname === "/api/github/repos" && request.method === "GET") {
        if (!env.GITHUB_TOKEN) return response({error:"Configure GITHUB_TOKEN as a Worker secret."},request,env,424);
        const r=await fetch("https://api.github.com/user/repos?sort=updated&per_page=50",{
          headers:{Authorization:`Bearer ${env.GITHUB_TOKEN}`,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Nexora-Forge"}
        });
        const data=await r.json();
        if(!r.ok) return response({error:data.message||"GitHub request failed"},request,env,r.status);
        return response({repositories:data.map(x=>({id:x.id,name:x.full_name,private:x.private,default_branch:x.default_branch,html_url:x.html_url,updated_at:x.updated_at}))},request,env);
      }
      if (url.pathname === "/api/audit" && request.method === "GET") {
        const rows=await env.DB.prepare("SELECT * FROM audit_events ORDER BY created_at DESC LIMIT 100").all();
        return response({events:rows.results||[]},request,env);
      }
      return response({error:"Endpoint not found"},request,env,404);
    } catch(error) {
      await audit(env,"api.error",url.pathname,"error",error.message);
      return response({error:error.message||"Internal error"},request,env,500);
    }
  }
};

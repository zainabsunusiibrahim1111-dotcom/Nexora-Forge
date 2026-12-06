import { useState } from 'react'
import {
  Activity, Bot, Boxes, Braces, ChevronDown, ChevronRight, CircleHelp,
  Cloud, Code2, Command, GitBranch, Github, LayoutDashboard, MessageSquare,
  MoreHorizontal, PanelLeftClose, Plus, Search, Settings2, ShieldCheck,
  Sparkles, Terminal, Workflow, Zap, ArrowUp, Paperclip, Play, Check,
  Clock3, Cpu, Plug, FolderGit2, ExternalLink
} from 'lucide-react'

const nav = [
  { label: 'Workspace', icon: LayoutDashboard },
  { label: 'Projects', icon: FolderGit2 },
  { label: 'Agent tasks', icon: Bot },
  { label: 'Connections', icon: Plug },
  { label: 'Model providers', icon: Cpu },
  { label: 'Usage & limits', icon: Activity },
]
const integrations = [
  { name: 'GitHub', detail: 'Repositories, branches and pull requests', icon: Github, state: 'Ready to connect', tone: 'light' },
  { name: 'Cloudflare', detail: 'Pages, Workers, DNS and deployments', icon: Cloud, state: 'Ready to connect', tone: 'orange' },
  { name: 'MCP servers', detail: 'Bring tools into your coding agent', icon: Boxes, state: 'Connection manager', tone: 'violet' },
  { name: 'WhatsApp', detail: 'Business messaging via Meta APIs', icon: MessageSquare, state: 'Planned', tone: 'green' },
  { name: 'Instagram', detail: 'Messaging and comments via Meta APIs', icon: Workflow, state: 'Planned', tone: 'pink' },
]
function Icon({ children, className='' }) { return <span className={'icon '+className}>{children}</span> }

export default function App() {
  const [active, setActive] = useState('Workspace')
  const [mode, setMode] = useState('Build')
  const [prompt, setPrompt] = useState('')
  const [project, setProject] = useState('Nexora-Forge')
  const [notice, setNotice] = useState('')
  const [tasks, setTasks] = useState([])
  const [sidebar, setSidebar] = useState(true)
  const [apiUrl, setApiUrl] = useState('')
  const [apiToken, setApiToken] = useState('')
  const [apiStatus, setApiStatus] = useState('Not configured')
  const [repos, setRepos] = useState([])

  async function forgeApi(path, options = {}) {
    if (!apiUrl || !apiToken) throw new Error('Configure the Worker URL and access token in Connections first.')
    const res = await fetch(apiUrl.replace(/\/$/, '') + path, {
      ...options,
      headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + apiToken, ...(options.headers || {}) }
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Forge API request failed')
    return data
  }
  async function testApi() {
    try {
      const res = await fetch(apiUrl.replace(/\/$/, '') + '/api/health')
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error('Health check failed')
      setApiStatus(data.database ? 'Connected · D1 ready' : 'Connected · D1 missing')
    } catch (error) { setApiStatus('Failed · ' + error.message) }
  }
  async function loadRepos() {
    try {
      const data = await forgeApi('/api/github/repos')
      setRepos(data.repositories || [])
      setNotice('Loaded ' + (data.repositories || []).length + ' GitHub repositories.')
    } catch (error) { setNotice(error.message) }
  }

  async function submitTask(e) {
    e.preventDefault()
    if (!prompt.trim()) return
    const title = prompt.trim()
    const taskId = Date.now()
    setTasks(prev => [{ id: taskId, title, mode, status: 'Queued locally' }, ...prev])
    setPrompt('')
    if (!apiUrl || !apiToken) {
      setNotice('Task is saved in this browser session. Connect the Forge Worker in Connections to persist it and call a model.')
      return
    }
    try {
      const saved = await forgeApi('/api/tasks', { method: 'POST', body: JSON.stringify({ title, mode: mode.toLowerCase() }) })
      const answer = await forgeApi('/api/chat', { method: 'POST', body: JSON.stringify({
        provider: 'auto',
        messages: [
          { role: 'system', content: 'You are NEXORA FORGE, a senior software engineering agent. Give careful plans and code guidance. Never claim to edit files, execute commands, run tests or deploy unless a connected tool actually did so.' },
          { role: 'user', content: title }
        ]
      }) })
      setTasks(prev => prev.map(task => task.id === taskId ? { ...task, id: saved.id, status: 'Model response received', result: answer.text, provider: answer.provider } : task))
      setNotice('Response received from ' + answer.provider + '. Terminal execution and repository edits are not enabled yet.')
    } catch (error) {
      setTasks(prev => prev.map(task => task.id === taskId ? { ...task, status: 'Saved · needs setup', result: error.message } : task))
      setNotice(error.message)
    }
  }

  return <div className="shell">
    {sidebar && <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Command size={18}/></div><div><b>NEXORA</b><span>FORGE</span></div><button className="icon-btn collapse" onClick={()=>setSidebar(false)} aria-label="Collapse sidebar"><PanelLeftClose size={16}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">N</div><div><b>Personal workspace</b><small>Free-first environment</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">DEVELOPMENT</div>
      {nav.map(item => <button key={item.label} className={'nav-item '+(active===item.label?'selected':'')} onClick={()=>setActive(item.label)}><item.icon size={17}/><span>{item.label}</span>{item.label==='Agent tasks'&&tasks.length>0&&<em>{tasks.length}</em>}</button>)}
      <div className="nav-label second">YOUR WORKSPACE</div>
      <button className="nav-item selected-project"><Code2 size={17}/><span>{project}</span><span className="live-dot"/></button>
      <div className="sidebar-bottom"><div className="plan-card"><div className="plan-head"><Sparkles size={15}/><b>Free-first setup</b></div><p>Usage-aware models and cloud resources. No surprise spending.</p><div className="plan-meter"><i/></div><small>Spending limit: $0</small></div><div className="profile"><div className="profile-avatar">ZS</div><div><b>Zainab Sunusi</b><small>Founder workspace</small></div><MoreHorizontal size={17}/></div></div>
    </aside>}
    <main className="main">
      <header className="topbar">{!sidebar&&<button className="icon-btn" onClick={()=>setSidebar(true)}><PanelLeftClose size={17}/></button>}<div className="crumb">NEXORA FORGE <ChevronRight size={14}/> <span>{active}</span></div><div className="top-actions"><div className="status"><i/> System ready</div><button className="icon-btn"><CircleHelp size={17}/></button><button className="icon-btn"><Settings2 size={17}/></button><div className="profile-avatar small">ZS</div></div></header>
      <div className="content">
        {active==='Workspace' ? <>
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR AI DEVELOPMENT ENVIRONMENT</div><h1>Build something<br/><span>remarkable.</span></h1><p className="intro">Your projects, AI agents and developer tools — together in one workspace.</p></div><div className="welcome-orb"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core"><Command size={34}/></div></div></div>
          <section className="stats"><div className="stat"><span>ACTIVE PROJECT</span><b>{project}</b><small><GitBranch size={12}/> main branch</small></div><div className="stat"><span>AGENT TASKS</span><b>{tasks.length.toString().padStart(2,'0')}</b><small><Clock3 size={12}/> Session queue</small></div><div className="stat"><span>MODEL ROUTING</span><b>Multi-provider</b><small><Activity size={12}/> Fallback-ready design</small></div><div className="stat"><span>SPENDING MODE</span><b>₦0 upfront</b><small><ShieldCheck size={12}/> Paid calls disabled by default</small></div></section>
          <section className="build-grid"><div className="panel composer-panel"><div className="panel-top"><div><span className="eyebrow">START BUILDING</span><h2>What are we working on?</h2></div><span className="agent-badge"><span/> FORGE AGENT</span></div><div className="mode-tabs">{['Ask','Build','Debug','Autonomous'].map(m=><button className={mode===m?'active':''} onClick={()=>setMode(m)} key={m}>{m==='Ask'?<MessageSquare size={14}/>:m==='Debug'?<Zap size={14}/>:m==='Autonomous'?<Bot size={14}/>:<Code2 size={14}/>} {m}</button>)}</div><form onSubmit={submitTask}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe what you want to build, fix or explore..."/><div className="composer-footer"><div><button type="button" className="subtle-btn"><Paperclip size={14}/> Add context</button><button type="button" className="subtle-btn"><FolderGit2 size={14}/> {project} <ChevronDown size={13}/></button></div><button className="send-btn" type="submit">Queue task <ArrowUp size={15}/></button></div></form><div className="composer-note"><ShieldCheck size={13}/> Tasks are queued locally in this preview; execution activates after secure provider setup.</div>{notice&&<div className="notice">{notice}</div>}</div>
          <div className="panel quick-panel"><div className="panel-top"><div><span className="eyebrow">QUICK ACCESS</span><h2>Developer tools</h2></div><MoreHorizontal size={18}/></div>{[{name:'GitHub repositories',desc:'Browse and manage your code',icon:Github},{name:'Cloudflare projects',desc:'Deploy and manage infrastructure',icon:Cloud},{name:'MCP connections',desc:'Connect external tools',icon:Plug},{name:'Terminal & preview',desc:'Cloud execution environment',icon:Terminal}].map(x=><button className="quick-link" key={x.name} onClick={()=>setActive(x.name.includes('GitHub')?'Connections':x.name.includes('Cloudflare')?'Connections':'Connections')}><Icon><x.icon size={17}/></Icon><span><b>{x.name}</b><small>{x.desc}</small></span><ChevronRight size={16}/></button>)}</div></section>
          <section className="lower-grid"><div className="panel"><div className="panel-top"><div><span className="eyebrow">RECENT ACTIVITY</span><h2>Task timeline</h2></div><button className="text-btn" onClick={()=>setActive('Agent tasks')}>View all <ChevronRight size={14}/></button></div>{tasks.length===0?<div className="empty"><div className="empty-icon"><Terminal size={19}/></div><b>Your workspace is ready</b><p>Your agent tasks and checkpoints will appear here.</p></div>:tasks.slice(0,4).map(t=><div className="task-row" key={t.id}><div className="task-icon"><Code2 size={15}/></div><div><b>{t.title}</b><small>{t.mode} · {t.status}</small></div><span className="queued">QUEUED</span></div>)}</div><div className="panel readiness"><div className="panel-top"><div><span className="eyebrow">SYSTEM CHECKLIST</span><h2>Connect your tools</h2></div><ShieldCheck size={18}/></div>{integrations.slice(0,3).map(x=><div className="ready-row" key={x.name}><span className="check"><Check size={12}/></span><span>{x.name}</span><small>{x.state}</small></div>)}<button className="text-btn" onClick={()=>setActive('Connections')}>Manage connections <ChevronRight size={14}/></button></div></section>
        </> : active==='Connections' ? <><div className="page-heading"><span className="eyebrow">INTEGRATION HUB</span><h1>Your tools.<br/><span>One agent.</span></h1><p>Connect the services Forge can use while it builds and maintains your projects.</p></div><div className="panel api-config"><div className="panel-top"><div><span className="eyebrow">PRIVATE API CONNECTION</span><h2>Connect your Forge Worker</h2></div><span className="connection-state">{apiStatus}</span></div><p>Enter the deployed Worker URL and its FORGE_ACCESS_TOKEN. The token stays in page memory and is not saved by this preview.</p><label>Worker API URL<input value={apiUrl} onChange={e=>setApiUrl(e.target.value)} placeholder="https://nexora-forge-api.your-subdomain.workers.dev" /></label><label>Forge access token<input type="password" value={apiToken} onChange={e=>setApiToken(e.target.value)} placeholder="Paste your Worker access token" /></label><div className="api-actions"><button className="connect-btn" onClick={testApi}>Test API connection</button><button className="connect-btn" onClick={loadRepos}>Fetch GitHub repositories</button></div>{repos.length>0&&<div className="repo-list">{repos.map(r=><div key={r.id}><Github size={14}/><span>{r.name}</span><small>{r.private?'Private':'Public'}</small></div>)}</div>}</div><div className="integration-grid">{integrations.map(x=><div className="panel integration-card" key={x.name}><div className={'integration-icon '+x.tone}><x.icon size={21}/></div><div className="integration-title"><h3>{x.name}</h3><span className="connection-state">{x.state}</span></div><p>{x.detail}</p><button className="connect-btn" onClick={()=>x.name==='GitHub'?loadRepos():setNotice(x.name+' requires its official server-side credentials and permissions.')}>{x.name==='GitHub'?'Load repositories':'Configure'} <ChevronRight size={14}/></button></div>)}</div><div className="panel security-note"><ShieldCheck size={18}/><div><b>Permission-first connections</b><p>Each integration will have scoped permissions, encrypted credentials and an activity log. No API secrets belong in browser storage.</p></div></div></> : active==='Model providers' ? <><div className="page-heading"><span className="eyebrow">MODEL ROUTER</span><h1>Never depend on<br/><span>one model.</span></h1><p>Provider adapters, quota-aware routing and resumable tasks.</p></div><div className="provider-grid">{['Cloudflare Workers AI','OpenAI API','Anthropic Claude','OpenAI-compatible endpoint'].map((x,i)=><div className="panel provider-card"><div className="provider-number">0{i+1}</div><h3>{x}</h3><p>{i===0?'Free allocation where available; model and daily limits apply.':'Optional provider. Requires your own API credentials and may incur charges.'}</p><span className="connection-state">{i===0?'Free-tier candidate':'Not connected'}</span><button className="connect-btn" onClick={()=>setNotice('Provider setup is not active in this UI foundation yet.')}>Provider settings</button></div>)}</div></> : active==='Agent tasks' ? <><div className="page-heading"><span className="eyebrow">TASK CONTROL</span><h1>Agent <span>tasks.</span></h1><p>Saved task requests and execution checkpoints.</p></div><div className="panel task-list">{tasks.length?tasks.map(t=><div className="task-row" key={t.id}><div className="task-icon"><Code2 size={15}/></div><div><b>{t.title}</b><small>{t.mode} · {t.status}</small></div><span className="queued">QUEUED</span></div>):<div className="empty"><Bot size={22}/><b>No tasks yet</b><p>Start with a task from your workspace.</p></div>}</div></> : active==='Usage & limits' ? <><div className="page-heading"><span className="eyebrow">COST CONTROL</span><h1>Stay in <span>control.</span></h1><p>Free-first usage policy. Paid provider requests remain off until explicitly enabled.</p></div><div className="panel usage-card"><div><span className="eyebrow">INITIAL SPENDING CAP</span><h2>₦0</h2><p>No paid API usage should occur without your explicit opt-in.</p></div><ShieldCheck size={30}/></div></> : <div className="page-heading"><span className="eyebrow">PROJECTS</span><h1>Your <span>projects.</span></h1><p>Connect a GitHub repository to begin working with your code.</p><div className="panel repo-placeholder"><Github size={25}/><b>Nexora-Forge</b><p>Repository: zainabsunusiibrahim1111-dotcom/Nexora-Forge</p><span className="connection-state">Repository access verified</span></div></div>}
        <footer>© 2026 NEXORA FORGE <span>BUILT FOR INDEPENDENT BUILDERS</span><span>FREE-FIRST BY DESIGN</span></footer>
      </div>
    </main>
  </div>
}

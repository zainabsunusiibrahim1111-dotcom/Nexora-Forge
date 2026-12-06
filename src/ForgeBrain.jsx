import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, BrainCircuit, CheckCircle2, ChevronRight, CircleDot, ClipboardCheck, Clock3, GitBranch, LockKeyhole, Mic, MicOff, Pause, Play, RotateCcw, ShieldCheck, Sparkles, Users, Volume2, VolumeX } from 'lucide-react'

const roles = [
  { name:'Product Manager', cues:['feature','product','customer','scope','requirement','launch'], output:'Outcome, scope and acceptance criteria' },
  { name:'Researcher', cues:['research','compare','competitor','market','source','latest'], output:'Evidence and findings with uncertainty labels' },
  { name:'Architect', cues:['architecture','system','database','integration','security','api'], output:'System design, data model and risk review' },
  { name:'Software Engineer', cues:['code','build','bug','website','app','implement','deploy'], output:'Implementation plan and code changes where tools permit' },
  { name:'QA Reviewer', cues:['test','review','quality','check','validate','audit'], output:'Acceptance checks, defects and release recommendation' },
  { name:'Brand & Copy Chief', cues:['brand','copy','write','marketing','social','campaign','book'], output:'Voice-aligned creative and messaging' },
  { name:'Publishing Editor', cues:['book','novel','manuscript','kdp','chapter','cover'], output:'Editorial, continuity and publishing checks' },
  { name:'Operations Manager', cues:['schedule','plan','day','task','manage','organise','organize'], output:'Priorities, dependencies and handoffs' },
]
const stages = ['Understand','Frame','Plan','Assign','Execute','Review','Report']
const read = () => { try { return JSON.parse(localStorage.getItem('forge-brain-history-v1') || '[]') } catch { return [] } }
const matchRoles = (brief) => { const s=brief.toLowerCase(); const found=roles.filter(r=>r.cues.some(c=>s.includes(c))); return found.length ? found : [roles[0],roles[7]] }

export default function ForgeBrain({ forgeApi, onNotice }) {
  const [brief,setBrief]=useState('')
  const [project,setProject]=useState('Nexora')
  const [mode,setMode]=useState('Collaborate')
  const [budget,setBudget]=useState('₦0 · free-first')
  const [deadline,setDeadline]=useState('')
  const [busy,setBusy]=useState(false)
  const [phase,setPhase]=useState('idle')
  const [result,setResult]=useState(null)
  const [history,setHistory]=useState(read)
  const [approved,setApproved]=useState(false)
  const [cloudRunId,setCloudRunId]=useState('')
  const [cloudStatus,setCloudStatus]=useState('')
  const [cloudTasks,setCloudTasks]=useState([])
  const [refreshBusy,setRefreshBusy]=useState(false)
  const [approvalBusy,setApprovalBusy]=useState(false)
  const [error,setError]=useState('')
  const [listening,setListening]=useState(false)
  const [speaking,setSpeaking]=useState(false)
  const [speechDraft,setSpeechDraft]=useState('')
  const recognitionRef=useRef(null)
  const assigned=useMemo(()=>matchRoles(brief),[brief])
  useEffect(()=>{try{localStorage.setItem('forge-brain-history-v1',JSON.stringify(history.slice(0,30)))}catch{}},[history])

  function startListening(){
    if(typeof window==='undefined') return
    const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!SpeechRecognition){onNotice('Speech recognition is not available in this browser. Use your phone keyboard microphone to dictate into the brief.');return}
    try{
      const recognition=new SpeechRecognition()
      recognition.lang='en-NG'
      recognition.interimResults=true
      recognition.continuous=false
      recognition.onstart=()=>setListening(true)
      recognition.onresult=(event)=>{
        let finalText=''
        let interim=''
        for(let i=event.resultIndex;i<event.results.length;i++){
          const transcript=event.results[i][0]?.transcript||''
          if(event.results[i].isFinal) finalText+=transcript
          else interim+=transcript
        }
        if(finalText) setBrief(prev=>(prev.trim()?prev.trim()+' ':'')+finalText.trim())
        setSpeechDraft(interim)
      }
      recognition.onerror=(event)=>onNotice('Speech input issue: '+(event.error||'Please try again.'))
      recognition.onend=()=>{setListening(false);setSpeechDraft('')}
      recognitionRef.current=recognition
      recognition.start()
    }catch(err){setListening(false);onNotice(err.message||'Could not start speech recognition.')}
  }
  function stopListening(){try{recognitionRef.current?.stop()}catch{};setListening(false)}
  function speakReport(){
    if(typeof window==='undefined'||!window.speechSynthesis||!result?.text){onNotice('Speech playback is not supported in this browser.');return}
    if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return}
    const utterance=new SpeechSynthesisUtterance(result.text.slice(0,12000))
    utterance.lang='en-NG'
    utterance.rate=0.96
    utterance.pitch=1
    const voices=window.speechSynthesis.getVoices()
    const preferred=voices.find(v=>/en-NG/i.test(v.lang))||voices.find(v=>/en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))
    if(preferred) utterance.voice=preferred
    utterance.onstart=()=>setSpeaking(true)
    utterance.onend=()=>setSpeaking(false)
    utterance.onerror=()=>setSpeaking(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }
  useEffect(()=>()=>{try{recognitionRef.current?.stop();window.speechSynthesis?.cancel()}catch{}},[])
  async function runBrain(e){
    e.preventDefault()
    if(!brief.trim()) return
    setBusy(true);setPhase('understand');setError('');setResult(null);setApproved(false)
    const system=`You are NEXORA FORGE BRAIN, an orchestration lead coordinating specialist roles. Work through: Understand, Frame, Plan, Assign, Execute-readiness, Review-readiness, Report. You are NOT conscious and must not imply autonomous abilities that are not connected. You may plan and produce text only in this request. Do not claim to edit repositories, run commands, browse live sources, contact people, publish, deploy, schedule, make calls or execute external actions unless a connected tool actually did it. Distinguish verified facts, user-provided context, assumptions and unknowns. Respect budget and deadline. Default to free-first and zero paid spend. Require explicit approval before publishing, messaging, calling, deploying, deleting, spending or changing production. Keep private and business contexts separated. Return a useful, detailed response with headings: PROJECT BRIEF, SUCCESS CRITERIA, ASSUMPTIONS & QUESTIONS, SPECIALIST ASSIGNMENTS, EXECUTION PLAN, RISKS & APPROVAL GATES, REVIEW CHECKLIST, FOUNDER BRIEF. Make the plan practical and sequence dependencies. If important information is missing, proceed with labelled assumptions and ask only the single most important question at the end.`
    const user=`Project/context: ${project}\nAutonomy: ${mode}\nBudget ceiling: ${budget}\nDeadline: ${deadline||'Not specified'}\nFounder request: ${brief.trim()}\n\nRelevant available specialist roles: ${assigned.map(x=>x.name+' — '+x.output).join('; ')}\n\nProduce a plan and readiness assessment. Do not pretend the specialists were separately invoked; you are coordinating roles conceptually in this response.`
    try{
      const data=await forgeApi('/api/chat',{method:'POST',body:JSON.stringify({provider:'auto',messages:[{role:'system',content:system},{role:'user',content:user}]})})
      const record={id:Date.now(),brief:brief.trim(),project,mode,budget,deadline,createdAt:new Date().toISOString(),provider:data.provider||'Configured model',text:data.text||'No response returned'}
      setResult(record);setHistory(prev=>[record,...prev].slice(0,30));setPhase('report')
      try {
        const section=(record.text.match(/EXECUTION PLAN[\s\S]*?(?=\n[A-Z][A-Z &/()-]{3,}\n|$)/i)||[])[0]||record.text
        const extracted=section.split('\n').map(line=>line.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(line=>line.length>12&&!/^EXECUTION PLAN$/i.test(line)).slice(0,15)
        const taskItems=(extracted.length?extracted:[brief.trim()]).map((line,index)=>({title:line.slice(0,220),description:line,specialist:assigned[index%assigned.length]?.name||'Operations Manager',dependsOn:index>0?[index-1]:[]}))
        const saved=await forgeApi('/api/brain/runs',{method:'POST',body:JSON.stringify({brief:record.brief,title:record.brief.slice(0,160),project:record.project,autonomy:record.mode,budget:record.budget,deadline:record.deadline,planText:record.text,tasks:taskItems})})
        setCloudRunId(saved.id);setCloudStatus('Saved in Forge database · awaiting your approval')
        const detail=await forgeApi('/api/brain/runs/'+saved.id)
        setCloudTasks(detail.tasks||[])
      } catch(saveError) { setCloudRunId('');setCloudStatus('Cloud save unavailable: '+(saveError.message||'Worker not connected')) }
      onNotice('Forge Brain prepared your plan. Review it before approving any tasks.')
    }catch(err){setError(err.message||'Forge Brain could not reach a configured model.');setPhase('blocked');onNotice(err.message||'Forge Brain request failed.')}
    finally{setBusy(false)}
  }
  async function approvePlan(){
    if(!cloudRunId){onNotice('Connect the Forge Worker to save and approve this plan in the cloud.');return}
    setApprovalBusy(true)
    try{
      const saved=await forgeApi('/api/brain/runs/'+cloudRunId+'/approve',{method:'POST',body:JSON.stringify({approved:true})})
      setCloudStatus('Approved · specialist tasks dispatched to the execution queue')
      await refreshCloudRun()
      onNotice(saved.message||'Plan approval recorded.')
    }catch(err){onNotice(err.message||'Could not record approval.')}
    finally{setApprovalBusy(false)}
  }
  async function refreshCloudRun(){
    if(!cloudRunId)return
    setRefreshBusy(true)
    try{const detail=await forgeApi('/api/brain/runs/'+cloudRunId);setCloudTasks(detail.tasks||[]);setCloudStatus('Cloud status refreshed · '+(detail.run?.status||'unknown'))}
    catch(err){setCloudStatus('Could not refresh cloud status: '+(err.message||'API error'))}
    finally{setRefreshBusy(false)}
  }
  function reset(){stopListening();if(typeof window!=='undefined')window.speechSynthesis?.cancel();setSpeaking(false);setBrief('');setResult(null);setPhase('idle');setError('');setApproved(false);setCloudRunId('');setCloudStatus('');setCloudTasks([])}
  const phases=stages.map((name,i)=>({name,state:phase==='idle'?'waiting':i< (phase==='blocked'?1:phase==='report'?7:1)?'done':i===0?'active':'waiting'}))
  return <div className="forge-brain">
    <div className="page-heading"><span className="eyebrow">NEXORA FORGE · ORCHESTRATION CORE</span><h1>Forge <span>Brain.</span></h1><p>The command layer that turns a founder's brief into a coordinated plan, specialist handoffs and a reviewable result.</p></div>
    <div className="brain-status panel"><div className="brain-mark"><BrainCircuit size={23}/></div><div className="brain-status-copy"><b>Founder command intelligence</b><small>Plan · Coordinate · Review · Report</small></div><span className="connection-state">Model required</span></div>
    <div className="brain-grid">
      <section className="panel brain-intake"><div className="panel-top"><div><span className="eyebrow">01 · FOUNDER BRIEF</span><h2>What needs to happen?</h2></div><Sparkles size={18}/></div>
        <form onSubmit={runBrain}>
          <label>Request / desired outcome<textarea rows={6} value={brief} onChange={e=>setBrief(e.target.value)} placeholder="Tell Forge what you want to achieve. Include the problem, what success looks like and any constraints…" />{speechDraft&&<small className="brain-speech-interim">Hearing: {speechDraft}</small>}<div className="brain-voice-controls"><button type="button" className={listening?'voice-active':'voice-btn'} onClick={listening?stopListening:startListening}>{listening?<MicOff size={15}/>:<Mic size={15}/>} {listening?'Stop listening':'Speak to Forge'}</button><span>Voice input · English (Nigeria)</span></div></label>
          <div className="brain-fields"><label>Workspace<select value={project} onChange={e=>setProject(e.target.value)}><option>Nexora</option><option>Lissafi</option><option>Author & Publishing</option><option>Personal</option><option>New project</option></select></label><label>Autonomy level<select value={mode} onChange={e=>setMode(e.target.value)}><option>Assist</option><option>Collaborate</option><option>Delegate</option></select></label><label>Budget ceiling<select value={budget} onChange={e=>setBudget(e.target.value)}><option>₦0 · free-first</option><option>₦5,000 maximum</option><option>₦20,000 maximum</option><option>Ask before any spend</option></select></label><label>Deadline<input value={deadline} onChange={e=>setDeadline(e.target.value)} placeholder="e.g. 2 weeks / 18 December" /></label></div>
          <div className="brain-mode-note"><ShieldCheck size={15}/><span>Delegate still follows permission gates. No publishing, sending, deployment, deletion or paid spend happens without explicit approval.</span></div>
          <button className="send-btn brain-submit" type="submit" disabled={busy||!brief.trim()}>{busy?'Thinking and coordinating…':'Ask Forge Brain to lead'} <Sparkles size={14}/></button>
        </form>
        {error&&<div className="notice">{error} Configure the Forge Worker and model provider under Connections / Model providers.</div>}
      </section>
      <aside className="brain-side">
        <div className="panel brain-lifecycle"><div className="panel-top"><div><span className="eyebrow">02 · MANAGER LOOP</span><h2>How Brain works</h2></div><Activity size={17}/></div>
          <div className="brain-stages">{stages.map((s,i)=><div className={'brain-stage '+(phase==='report'?'complete':i===0&&busy?'active':'')} key={s}><span>{phase==='report'?<CheckCircle2 size={14}/>:<b>0{i+1}</b>}</span><div><b>{s}</b><small>{['Understand the outcome and constraints','Frame scope and success criteria','Sequence tasks and dependencies','Select specialist responsibilities','Prepare safe, permitted work','Check quality against the brief','Report evidence and next decisions'][i]}</small></div></div>)}</div>
        </div>
        <div className="panel brain-team"><div className="panel-top"><div><span className="eyebrow">03 · SPECIALIST POOL</span><h2>Potential assignments</h2></div><Users size={17}/></div>
          {assigned.map(r=><div className="brain-role" key={r.name}><span><CircleDot size={13}/></span><div><b>{r.name}</b><small>{r.output}</small></div><span className="connection-state">Role matched</span></div>)}
          <p className="brain-footnote">Role matching is a planning aid. These are not separate autonomous agents yet.</p>
        </div>
      </aside>
    </div>
    {result&&<section className="panel brain-result"><div className="panel-top"><div><span className="eyebrow">04 · BRAIN REPORT</span><h2>Founder execution brief</h2></div><div className="brain-report-actions"><button type="button" className="voice-btn" onClick={speakReport}>{speaking?<VolumeX size={14}/>:<Volume2 size={14}/>} {speaking?'Stop reading':'Read aloud'}</button><span className="connection-state">Generated · {result.provider}</span></div></div><div className="brain-result-meta"><span><GitBranch size={13}/>{result.project}</span><span><Clock3 size={13}/>{new Date(result.createdAt).toLocaleString()}</span><span><ClipboardCheck size={13}/>{result.mode} mode</span></div><pre>{result.text}</pre><div className="brain-approval"><div><LockKeyhole size={16}/><div><b>Plan only — execution not authorised</b><small>Review the plan first. Approval activates the saved task list; it does not execute tools or spend money.</small></div></div><label><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/> I have reviewed this plan and approve sending these specialist tasks to the configured Workers AI queue.</label><small className="brain-cloud-status">{cloudStatus||'Saving the task plan to your Forge database…'}</small><button className="connect-btn" disabled={!approved||!cloudRunId||approvalBusy} onClick={approvePlan}>{approvalBusy?'Recording approval…':'Approve task plan'} <ChevronRight size={14}/></button></div></section>}
    {cloudTasks.length>0&&<section className="panel brain-task-queue"><div className="panel-top"><div><span className="eyebrow">05 · LIVE EXECUTION QUEUE</span><h2>Specialist task progress</h2></div><button type="button" className="voice-btn" onClick={refreshCloudRun} disabled={refreshBusy}>{refreshBusy?"Refreshing…":"Refresh status"}</button></div><div className="brain-queue-list">{cloudTasks.map((task,index)=><div className="brain-queue-row" key={task.id}><span className="brain-queue-number">{String(index+1).padStart(2,"0")}</span><div><b>{task.title}</b><small>{task.specialist} · {task.status}</small>{task.result_text&&<details><summary>View specialist result</summary><pre>{task.result_text}</pre></details>}{task.error_text&&<small className="brain-task-error">{task.error_text}</small>}</div><span className="connection-state">{task.status}</span></div>)}</div><p className="brain-footnote">Tasks run as specialist model jobs through Cloudflare Queues. External code changes, shell commands, deployments and social actions remain separately permission-gated and are not performed by this model-only worker.</p></section>}
    <section className="panel brain-history"><div className="panel-top"><div><span className="eyebrow">05 · CONTINUITY</span><h2>Recent brain sessions</h2></div><button className="text-btn" onClick={reset}><RotateCcw size={13}/> New brief</button></div>{history.length===0?<div className="empty"><BrainCircuit size={20}/><b>No brain sessions yet</b><p>Your locally saved plans will appear here.</p></div>:history.slice(0,5).map(h=><div className="brain-history-row" key={h.id}><div><b>{h.brief}</b><small>{h.project} · {h.mode} · {new Date(h.createdAt).toLocaleString()}</small></div><button className="text-btn" onClick={()=>{setResult(h);setBrief(h.brief);setProject(h.project);setMode(h.mode);setBudget(h.budget);setDeadline(h.deadline||'');setPhase('report')}}>Open report <ChevronRight size={13}/></button></div>)}</section>
    <p className="brain-disclaimer"><Pause size={13}/> Runtime status: D1 task graphs and approval-gated specialist model jobs are implemented. GitHub code-editing agent, MCP execution, isolated terminal, live memory sync and calendar integrations still need their dedicated adapters and credentials.</p>
  </div>
}

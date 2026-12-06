import { useEffect, useRef, useState } from 'react'
import WriterStudio from './WriterStudio.jsx'
import PersonalManager from './PersonalManager.jsx'
import PublishingHouse from './PublishingHouse.jsx'
import CopywritingStudio from './CopywritingStudio.jsx'
import KDPDesk from './KDPDesk.jsx'
import SocialCommand from './SocialCommand.jsx'
import ForgeBrain from './ForgeBrain.jsx'
import GitHubAgent from './GitHubAgent.jsx'
import {
  Activity, Bot, BrainCircuit, Boxes, Braces, PenLine, ChevronDown, ChevronRight, CircleHelp, Youtube, Instagram, ImagePlus, BookOpen,
  Cloud, Code2, Command, GitBranch, Github, LayoutDashboard, MessageSquare,
  MoreHorizontal, PanelLeftClose, Plus, Search, Settings2, ShieldCheck,
  Sparkles, Terminal, Workflow, Zap, ArrowUp, Paperclip, Play, Check,
  Clock3, CalendarCheck, Cpu, Plug, FolderGit2, ExternalLink, Mic, MicOff, Volume2
} from 'lucide-react'

const nav = [
  { label: 'Home', icon: LayoutDashboard },
  { label: 'Business HQ', icon: Boxes },
  { label: 'Nexora AI', icon: Bot },
  { label: 'Marketing', icon: PenLine },
  { label: 'Forge Brain', icon: BrainCircuit },
  { label: 'GitHub Coding Agent', icon: GitBranch },
  { label: 'Personal Manager', icon: Activity },
  { label: 'Developer workspace', icon: Code2 },
  { label: 'Projects', icon: FolderGit2 },
  { label: 'Agent tasks', icon: Bot },
  { label: 'Skill Studio', icon: BookOpen },
  { label: 'Writer Studio', icon: BookOpen },
  { label: 'Copywriting Studio', icon: PenLine },
  { label: 'KDP Publishing Desk', icon: BookOpen },
  { label: 'Social & Communications', icon: MessageSquare },
  { label: 'Publishing House', icon: BookOpen },
  { label: 'Cover Studio', icon: ImagePlus },
  { label: 'Voice & Audiobooks', icon: Activity },
  { label: 'Websites', icon: Cloud },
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
  const [active, setActive] = useState('Home')
  const [mode, setMode] = useState('Build')
  const [prompt, setPrompt] = useState('')
  const [project, setProject] = useState('Nexora-Forge')
  const [notice, setNotice] = useState('')
  const [tasks, setTasks] = useState([])
  const [sidebar, setSidebar] = useState(() => typeof window === 'undefined' ? true : window.innerWidth > 720)
  const [apiUrl, setApiUrl] = useState(() => typeof window !== 'undefined' ? (localStorage.getItem('nexora-worker-url') || 'https://nexora-forge.sunusizainib640.workers.dev') : 'https://nexora-forge.sunusizainib640.workers.dev')
  const [apiToken, setApiToken] = useState(() => typeof window !== 'undefined' ? (sessionStorage.getItem('nexora-worker-token') || '') : '')
  const [apiStatus, setApiStatus] = useState('Not configured')
  const [repos, setRepos] = useState([])
  const [founderOverview, setFounderOverview] = useState(null)
  const [sourcePlatform, setSourcePlatform] = useState('youtube')
  const [sourceUrl, setSourceUrl] = useState('')
  const [sourceTitle, setSourceTitle] = useState('')
  const [sourceNotes, setSourceNotes] = useState('')
  const [sourceTranscript, setSourceTranscript] = useState('')
  const [learningSources, setLearningSources] = useState([])
  const [skills, setSkills] = useState([])
  const [generatedSkill, setGeneratedSkill] = useState(null)
  const [skillBusy, setSkillBusy] = useState(false)
  const [voiceListening,setVoiceListening]=useState(false)
  const voiceRecognition=useRef(null)

  useEffect(() => { if (apiUrl) localStorage.setItem('nexora-worker-url', apiUrl.trim()) }, [apiUrl])
  useEffect(() => { if (apiToken) sessionStorage.setItem('nexora-worker-token', apiToken); else sessionStorage.removeItem('nexora-worker-token') }, [apiToken])

  async function forgeApi(path, options = {}) {
    if (!apiUrl || !apiToken) throw new Error('Configure the Worker URL and access token in Connections first.')
    let res
    try {
      res = await fetch(apiUrl.replace(/\/$/, '') + path, {
        ...options,
        headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + apiToken, ...(options.headers || {}) }
      })
    } catch (error) {
      throw new Error('Cannot reach the Forge Worker. Check its URL, deployment and allowed website origin (CORS). ' + (error.message || ''))
    }
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error || ('Forge API returned HTTP ' + res.status))
    return data
  }
  async function testApi() {
    if (!apiUrl.trim()) { setApiStatus('Enter Worker URL'); return }
    try {
      const healthRes = await fetch(apiUrl.replace(/\/$/, '') + '/api/health')
      const health = await healthRes.json().catch(() => ({}))
      if (!healthRes.ok || !health.ok) throw new Error(health.error || 'Worker health check failed.')
      if (!health.database) throw new Error('Worker is online, but the D1 database binding named DB is missing.')
      if (!apiToken.trim()) throw new Error('Worker is online. Paste the FORGE_ACCESS_TOKEN to finish the private connection.')
      const status = await forgeApi('/api/status')
      if (!status.database) throw new Error('D1 database is not available to the Worker.')
      await loadFounderOverview()
      const modelState = status.workersAI ? 'Workers AI ready' : 'No AI provider configured'
      const githubState = status.github ? 'GitHub ready' : 'GitHub token missing'
      setApiStatus('Connected · ' + modelState + ' · ' + githubState)
      setNotice('Worker and D1 verified. ' + modelState + '. ' + githubState + '.');
    } catch (error) { setApiStatus('Failed · ' + error.message) }
  }
  async function loadFounderOverview() {
    const data = await forgeApi('/api/founder/overview')
    setFounderOverview(data)
    return data
  }
  async function loadRepos() {
    try {
      const data = await forgeApi('/api/github/repos')
      setRepos(data.repositories || [])
      setNotice('Loaded ' + (data.repositories || []).length + ' GitHub repositories.')
    } catch (error) { setNotice(error.message) }
  }

  async function loadSkillLibrary() {
    try {
      const [sourceData,skillData]=await Promise.all([forgeApi('/api/learning/sources'),forgeApi('/api/skills')])
      setLearningSources(sourceData.sources||[])
      setSkills(skillData.skills||[])
    } catch(error) { setNotice(error.message) }
  }
  async function addLearningSource(e) {
    e.preventDefault()
    setSkillBusy(true)
    try {
      await forgeApi('/api/learning/sources',{method:'POST',body:JSON.stringify({
        platform:sourcePlatform,url:sourceUrl,title:sourceTitle,
        sourceType:sourcePlatform==='upload'?'image':'video',
        notes:sourceNotes,transcript:sourceTranscript
      })})
      setSourceUrl('');setSourceTitle('');setSourceNotes('');setSourceTranscript('')
      await loadSkillLibrary()
      setNotice('Learning source saved. Generate a skill from it when ready.')
    } catch(error) { setNotice(error.message) }
    finally { setSkillBusy(false) }
  }
  async function generateSkill() {
    setSkillBusy(true)
    try {
      const result=await forgeApi('/api/skills/generate',{method:'POST',body:JSON.stringify({sourceIds:learningSources.map(x=>x.id).slice(0,10)})})
      setGeneratedSkill(result)
      await loadSkillLibrary()
      setNotice('Created draft skill using '+result.provider+'. Review it before activating.')
    } catch(error) { setNotice(error.message) }
    finally { setSkillBusy(false) }
  }
  async function activateSkill(skillId) {
    try { await forgeApi('/api/skills/'+skillId,{method:'PATCH',body:JSON.stringify({status:'active'})}); await loadSkillLibrary(); setNotice('Skill activated in your library.') }
    catch(error) { setNotice(error.message) }
  }

  function toggleVoiceInput(){
    if(voiceListening){try{voiceRecognition.current?.stop()}catch{};setVoiceListening(false);return}
    if(typeof window==='undefined')return
    const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!SpeechRecognition){setNotice('Speech recognition is not supported in this browser. Use the microphone on your phone keyboard to dictate.');return}
    try{
      const recognition=new SpeechRecognition()
      recognition.lang='en-NG';recognition.interimResults=false;recognition.continuous=false
      recognition.onstart=()=>setVoiceListening(true)
      recognition.onresult=event=>{const spoken=event.results?.[0]?.[0]?.transcript||'';if(spoken)setPrompt(prev=>(prev.trim()?prev.trim()+' ':'')+spoken)}
      recognition.onerror=event=>setNotice('Voice input: '+(event.error||'Please try again.'))
      recognition.onend=()=>setVoiceListening(false)
      voiceRecognition.current=recognition
      recognition.start()
    }catch(error){setVoiceListening(false);setNotice(error.message||'Could not start microphone input.')}
  }

  function readTaskAloud(text){
    if(typeof window==='undefined'||!window.speechSynthesis){setNotice('Speech playback is not supported in this browser.');return}
    window.speechSynthesis.cancel()
    const utterance=new SpeechSynthesisUtterance(String(text||'').slice(0,12000))
    utterance.lang='en-NG';utterance.rate=0.96
    const voices=window.speechSynthesis.getVoices()
    const voice=voices.find(v=>/en-NG/i.test(v.lang))||voices.find(v=>/en-GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))
    if(voice)utterance.voice=voice
    window.speechSynthesis.speak(utterance)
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
      await forgeApi('/api/founder/tasks', { method: 'POST', body: JSON.stringify({ title, description: 'Created from the NEXORA ONE command centre. Mode: ' + mode, priority: 'normal' }) })
      await loadFounderOverview()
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
    {sidebar && <><button className="mobile-backdrop" aria-label="Close navigation" onClick={()=>setSidebar(false)}/><aside className="sidebar">
      <div className="brand"><div className="brand-mark"><img src="/brand/nexora-mark.svg" alt="Nexora logo" /></div><div><b>NEXORA</b><span>ONE</span></div><button className="icon-btn collapse" onClick={()=>setSidebar(false)} aria-label="Collapse sidebar"><PanelLeftClose size={16}/></button></div>
      <div className="workspace-switch"><div className="workspace-avatar">N</div><div><b>Personal workspace</b><small>Free-first environment</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">NEXORA ONE</div>
      {nav.map(item => <button key={item.label} className={'nav-item '+(active===item.label?'selected':'')} onClick={()=>setActive(item.label)}><item.icon size={17}/><span>{item.label}</span>{item.label==='Agent tasks'&&tasks.length>0&&<em>{tasks.length}</em>}</button>)}
      <div className="nav-label second">YOUR PROJECTS</div>
      <button className="nav-item selected-project"><Code2 size={17}/><span>{project}</span><span className="live-dot"/></button>
      <div className="sidebar-bottom"><div className="plan-card"><div className="plan-head"><Sparkles size={15}/><b>Free-first setup</b></div><p>Usage-aware models and cloud resources. No surprise spending.</p><div className="plan-meter"><i/></div><small>Spending limit: $0</small></div><div className="profile"><div className="profile-avatar">ZS</div><div><b>Zainab Sunusi</b><small>Founder workspace</small></div><MoreHorizontal size={17}/></div></div>
    </aside></>}
    <main className="main">
      <header className="topbar"><button className="mobile-menu-btn icon-btn" onClick={()=>setSidebar(!sidebar)} aria-label="Toggle navigation"><PanelLeftClose size={17}/></button>{!sidebar&&<button className="desktop-menu-btn icon-btn" onClick={()=>setSidebar(true)}><PanelLeftClose size={17}/></button>}<div className="crumb">NEXORA ONE <ChevronRight size={14}/> <span>{active}</span></div><div className="top-actions"><div className="status"><i/> {apiStatus}</div><button className="icon-btn"><CircleHelp size={17}/></button><button className="icon-btn"><Settings2 size={17}/></button><div className="profile-avatar small">ZS</div></div></header>
      <div className="content">
        {active==='Home' ? <>
          <section className="founder-hero">
            <div><span className="eyebrow"><Sparkles size={13}/> FOUNDER COMMAND CENTRE</span><h1>Your bigger picture.</h1><p>One calm place to run your work, businesses and ideas.</p></div>
            <div className="hero-orbit"><div className="orbit-ring"/><div className="orbit-ring second"/><div className="orbit-core"><Command size={30}/></div></div>
          </section>
          <section className="founder-kpis">
            <div className="founder-kpi"><span className="kpi-icon"><FolderGit2 size={19}/></span><div><small>Business workspaces</small><b>03</b></div><span className="kpi-note">Nexora · Lissafi · Publishing</span></div>
            <div className="founder-kpi"><span className="kpi-icon"><Check size={19}/></span><div><small>Founder priorities</small><b>03</b></div><span className="kpi-note">Current focus areas</span></div>
            <div className="founder-kpi"><span className="kpi-icon"><Bot size={19}/></span><div><small>Requests this session</small><b>{String(tasks.length).padStart(2,'0')}</b></div><span className="kpi-note">Local session activity</span></div>
            <div className="founder-kpi"><span className="kpi-icon"><Cloud size={19}/></span><div><small>Cloud connection</small><b className="kpi-status">{apiStatus.startsWith('Connected')?'Connected':'Not connected'}</b></div><span className="kpi-note">Verified connection only</span></div>
          </section>
          <section className="founder-main-grid">
            <div className="panel founder-portfolio"><div className="founder-panel-head"><div><span className="eyebrow">YOUR BUSINESS PORTFOLIO</span><h2>Business portfolio</h2></div><button className="text-btn" onClick={()=>setActive('Business HQ')}>View all <ArrowUp size={13}/></button></div>
              <button className="portfolio-row" onClick={()=>setActive('Business HQ')}><span className="portfolio-logo nx-logo"><img src="/brand/nexora-mark.svg" alt="Nexora" /></span><span className="portfolio-copy"><b>NEXORA</b><small>AI, software & automation</small></span><span className="portfolio-open">Open <ChevronRight size={14}/></span></button>
              <button className="portfolio-row" onClick={()=>setActive('Business HQ')}><span className="portfolio-logo li-logo"><img src="/brand/lissafi-mark.svg" alt="Lissafi" /></span><span className="portfolio-copy"><b>LISSAFI</b><small>Payments & business intelligence</small></span><span className="portfolio-open">Open <ChevronRight size={14}/></span></button>
              <button className="portfolio-row" onClick={()=>setActive('Business HQ')}><span className="portfolio-logo au-logo"><BookOpen size={22}/></span><span className="portfolio-copy"><b>AUTHOR & PUBLISHING</b><small>Books, editorial & KDP</small></span><span className="portfolio-open">Open <ChevronRight size={14}/></span></button>
            </div>
            <div className="panel founder-priorities"><div className="founder-panel-head"><div><span className="eyebrow">FOUNDER FOCUS</span><h2>Today's priorities</h2></div><CalendarCheck size={19}/></div>
              <div className="priority-row"><span>1</span><div><b>Move Nexora demos towards customers</b><small>Customer conversations and follow-up</small></div></div>
              <div className="priority-row"><span>2</span><div><b>Continue Lissafi merchant onboarding</b><small>Prove value using real merchant records</small></div></div>
              <div className="priority-row"><span>3</span><div><b>Improve author visibility</b><small>Build discovery and reader feedback</small></div></div>
              <button className="text-btn" onClick={()=>setActive('Personal Manager')}>Open personal manager <ChevronRight size={13}/></button>
            </div>
          </section>
          <section className="founder-lower-grid">
            <div className="panel founder-activity"><div className="founder-panel-head"><div><span className="eyebrow">WORKSPACE ACTIVITY</span><h2>Recent activity</h2></div><button className="text-btn" onClick={()=>setActive('Agent tasks')}>View all <ChevronRight size={13}/></button></div>
              {tasks.length?tasks.slice(0,4).map(t=><div className="founder-activity-row" key={t.id}><span className="activity-pulse"/><small>Just now</small><div><b>{t.title}</b><span>{t.mode} · {t.status}</span></div></div>):<div className="founder-empty"><Activity size={19}/><b>Your workspace activity will appear here</b><span>Start with a request or open one of your business workspaces.</span></div>}
            </div>
            <div className="panel founder-ai"><div className="ai-glow"><div className="ai-orb"><Sparkles size={25}/></div></div><div className="founder-ai-copy"><span className="eyebrow">NEXORA AI</span><h2>Your founder assistant.</h2><p>Plan, organise and move your work forward with a clear next step.</p><button className="send-btn" onClick={()=>setActive('Nexora AI')}><Sparkles size={14}/> Open Nexora AI <ChevronRight size={14}/></button></div></div>
          </section>
          <section className="founder-quick-grid">
            <button className="panel founder-quick" onClick={()=>setActive('GitHub Coding Agent')}><Code2 size={18}/><b>Forge Developer</b><small>Build and improve your software</small></button>
            <button className="panel founder-quick" onClick={()=>setActive('Marketing')}><PenLine size={18}/><b>Marketing</b><small>Plan campaigns and create copy</small></button>
            <button className="panel founder-quick" onClick={()=>setActive('Publishing House')}><BookOpen size={18}/><b>Publishing</b><small>Books, editing and KDP workflows</small></button>
            <button className="panel founder-quick" onClick={()=>setActive('Connections')}><Plug size={18}/><b>Connections</b><small>Connect your services securely</small></button>
          </section>
          <section className="founder-request-strip"><div><span className="eyebrow">NEED SOMETHING DONE?</span><b>Tell Forge what you need, in plain language.</b><small>You don't need to write code or know technical commands.</small></div><button className="send-btn" onClick={()=>setActive('Developer workspace')}>Open Forge <ChevronRight size={14}/></button></section>
          {notice&&<div className="notice">{notice}</div>}
        </>  : active==='Forge Brain' ? <ForgeBrain forgeApi={forgeApi} onNotice={setNotice}/> : active==='GitHub Coding Agent' ? <GitHubAgent forgeApi={forgeApi} onNotice={setNotice}/> : active==='Personal Manager' ? <PersonalManager forgeApi={forgeApi} onNotice={setNotice}/> : active==='Copywriting Studio' ? <CopywritingStudio forgeApi={forgeApi} onNotice={setNotice}/> : active==='KDP Publishing Desk' ? <KDPDesk forgeApi={forgeApi} onNotice={setNotice}/> : active==='Social & Communications' ? <SocialCommand forgeApi={forgeApi} onNotice={setNotice}/> : active==='Publishing House' ? <PublishingHouse mode="Editorial House" forgeApi={forgeApi} onNotice={setNotice}/> : active==='Cover Studio' ? <PublishingHouse mode="Cover Studio" forgeApi={forgeApi} onNotice={setNotice}/> : active==='Writer Studio' ? <WriterStudio forgeApi={forgeApi} onNotice={setNotice}/> : active==='Voice & Audiobooks' ? <>
          <div className="page-heading"><span className="eyebrow">VOICE & AUDIOBOOK STUDIO</span><h1>Give every word<br/><span>a voice.</span></h1><p>Voiceovers, fictional character voices, narration and full-length audiobook production.</p></div>
          <div className="studio-feature-grid">
            <div className="panel studio-feature"><div className="studio-feature-icon"><Activity size={21}/></div><span className="eyebrow">01 · FORGE VOICE</span><h2>Natural AI voiceovers</h2><p>Ad narration, UGC scripts, explainers, character dialogue and multilingual narration with delivery direction, pronunciation controls and take comparisons.</p><span className="connection-state">Speech engine not connected</span></div>
            <div className="panel studio-feature"><div className="studio-feature-icon"><BookOpen size={21}/></div><span className="eyebrow">02 · AUDIOBOOK STUDIO</span><h2>Turn books into audiobooks</h2><p>Import a manuscript, split chapters, choose a narrator, audition a sample, render chapter-by-chapter and assemble a mastered audiobook.</p><span className="connection-state">Audiobook pipeline planned</span></div>
          </div>
          <div className="panel studio-workflow"><div className="panel-top"><div><span className="eyebrow">VOICE PRODUCTION</span><h2>Production controls</h2></div><span className="connection-state">Not yet connected</span></div>
            <label>Voiceover script<textarea rows={6} placeholder="Paste or write the script you want narrated…" disabled/></label>
            <div className="studio-control-grid"><label>Voice style<select disabled><option>Warm, natural narrator</option></select></label><label>Language / accent<select disabled><option>Choose supported language</option></select></label><label>Delivery<select disabled><option>Conversational</option></select></label><label>Output<select disabled><option>MP3 / WAV</option></select></label></div>
            <button className="send-btn" disabled>Generate voice sample <Sparkles size={14}/></button>
            <p className="source-disclaimer">The interface is a planned studio, not a live TTS service yet. Free local voices will be offered where licences and hardware permit; premium-quality services require provider credentials or compute. No voice cloning without the speaker's explicit permission.</p>
          </div>
          <div className="panel studio-workflow"><div className="panel-top"><div><span className="eyebrow">AUDIOBOOK WORKFLOW</span><h2>From manuscript to finished book</h2></div><BookOpen size={18}/></div><div className="studio-steps"><div><b>01</b><span>Import manuscript</span><small>Writer Studio or document upload</small></div><div><b>02</b><span>Prepare narration</span><small>Chapter splits and pronunciation</small></div><div><b>03</b><span>Choose narrator</span><small>Audition and approve voice</small></div><div><b>04</b><span>Generate chapters</span><small>Resumable chapter rendering</small></div><div><b>05</b><span>Master and export</span><small>Quality checks and final files</small></div></div></div>
        </> : active==='Websites' ? <>
          <div className="page-heading"><span className="eyebrow">WEBSITE CONNECT</span><h1>Your websites.<br/><span>Under one roof.</span></h1><p>Connect sites you own so Forge can understand, improve and maintain their content and code.</p></div>
          <div className="panel website-connect-intro"><div className="studio-feature-icon"><Cloud size={21}/></div><div><b>One site profile per website</b><p>Forge will learn each site's structure, brand voice, content and connected repository—without mixing one business's identity with another.</p></div></div>
          <div className="integration-grid website-methods">{[{name:'GitHub repository',desc:'Read source code, draft changes on a branch and open a pull request.',state:'Existing API foundation'},{name:'Cloudflare Pages',desc:'Connect Pages projects, inspect deployments and publish approved builds.',state:'OAuth/API integration needed'},{name:'WordPress',desc:'Create draft posts and pages through official WordPress permissions.',state:'Connector planned'},{name:'Shopify / Webflow',desc:'Manage authorised store and CMS content using official APIs.',state:'Connector planned'},{name:'Public website',desc:'Read permitted public pages and sitemap; no write access without authentication.',state:'Read-only crawl planned'}].map(x=><div className="panel integration-card" key={x.name}><div className="integration-title"><h3>{x.name}</h3></div><p>{x.desc}</p><span className="connection-state">{x.state}</span></div>)}</div>
          <div className="panel studio-workflow"><div className="panel-top"><div><span className="eyebrow">SITE CONNECTIONS</span><h2>Connect a website</h2></div><span className="connection-state">Setup not yet implemented</span></div><label>Website domain<input placeholder="https://example.com" disabled/></label><label>Connection type<select disabled><option>Select website platform</option><option>GitHub</option><option>Cloudflare Pages</option><option>WordPress</option><option>Shopify</option><option>Webflow</option></select></label><button className="send-btn" disabled>Start secure connection <ChevronRight size={14}/></button><p className="source-disclaimer">Website publishing will be draft-first. Forge will show a diff and preview, require your approval before publishing, keep an audit trail and use rollback/version history where supported. OAuth credentials stay server-side.</p></div>
        </> : active==='Skill Studio' ? <>
          <div className="page-heading"><span className="eyebrow"><BookOpen size={13}/> VISUAL LEARNING ENGINE</span><h1>Learn once.<br/><span>Build forever.</span></h1><p>Turn tutorials, walkthroughs, design references and visual techniques into reusable Forge skills.</p></div>
          <div className="panel skill-intro"><div className="skill-intro-icon"><Sparkles size={22}/></div><div><b>From media to reusable workflows</b><p>Bring a YouTube tutorial, an Instagram reference, a photo or your own notes. Forge extracts the transferable process and drafts a structured skill you can reuse on future projects.</p></div></div>
          <div className="panel skill-source"><div className="panel-top"><div><span className="eyebrow">01 · ADD LEARNING MATERIAL</span><h2>Choose a source</h2></div><span className="connection-state">You control what gets imported</span></div>
            <div className="source-platforms">{[{id:'youtube',label:'YouTube',icon:Youtube},{id:'instagram',label:'Instagram',icon:Instagram},{id:'upload',label:'Photos / images',icon:ImagePlus},{id:'manual',label:'Notes / transcript',icon:BookOpen}].map(x=><button type="button" className={sourcePlatform===x.id?'active':''} onClick={()=>setSourcePlatform(x.id)} key={x.id}><x.icon size={16}/>{x.label}</button>)}</div>
            <form onSubmit={addLearningSource}>
              <label>Source URL (optional for notes or images)<input value={sourceUrl} onChange={e=>setSourceUrl(e.target.value)} placeholder={sourcePlatform==='youtube'?'https://youtube.com/watch?v=…':sourcePlatform==='instagram'?'https://www.instagram.com/reel/…':'Link to the original post or image'} /></label>
              <label>Title / what is this about?<input value={sourceTitle} onChange={e=>setSourceTitle(e.target.value)} placeholder="e.g. Building a premium landing page" /></label>
              <label>Transcript, captions or step-by-step observations<textarea value={sourceTranscript} onChange={e=>setSourceTranscript(e.target.value)} placeholder="Paste the video transcript, describe what happens in the video, or explain what is visible in the photo. Forge will only analyse material you provide or can lawfully access." rows={4}/></label>
              <label>Extra details and visual notes<textarea value={sourceNotes} onChange={e=>setSourceNotes(e.target.value)} placeholder="Tools used, design choices, sequence of actions, camera/editing techniques, colours, layout, what you want Forge to learn…" rows={3}/></label>
              <div className="skill-actions"><button className="send-btn" type="submit" disabled={skillBusy}>Save learning source <Plus size={15}/></button><button className="connect-btn" type="button" onClick={loadSkillLibrary}>Refresh library</button></div>
            </form>
            <p className="source-disclaimer">Platform access has limits: YouTube links can provide public video metadata, but transcript/caption access is not guaranteed. Instagram's official API primarily covers eligible accounts and authorised media, not arbitrary private content. For now, paste transcripts or add your own observations. Do not bypass logins, paywalls or platform restrictions.</p>
          </div>
          <div className="panel skill-library"><div className="panel-top"><div><span className="eyebrow">02 · YOUR KNOWLEDGE BASE</span><h2>Learning sources <span className="count-pill">{learningSources.length}</span></h2></div><button className="connect-btn" onClick={loadSkillLibrary}>Load sources & skills</button></div>{learningSources.length?learningSources.map(x=><div className="source-row" key={x.id}><div className="source-icon">{x.platform==='youtube'?<Youtube size={16}/>:x.platform==='instagram'?<Instagram size={16}/>:<ImagePlus size={16}/>}</div><div><b>{x.title}</b><small>{x.platform} · {x.status} · {x.source_url||'Notes provided'}</small></div></div>):<div className="empty"><BookOpen size={22}/><b>No learning sources yet</b><p>Add a tutorial, image reference or transcript above.</p></div>}
            <div className="skill-generate"><div><b>Turn your saved material into a skill</b><small>Forge creates a reusable procedure, checklist, examples and limitations.</small></div><button className="send-btn" onClick={generateSkill} disabled={skillBusy||learningSources.length===0}>{skillBusy?'Working…':'Generate skill'} <Sparkles size={15}/></button></div>
          </div>
          {generatedSkill&&<div className="panel generated-skill"><div className="panel-top"><div><span className="eyebrow">03 · NEW DRAFT SKILL</span><h2>{generatedSkill.name}</h2></div><span className="connection-state">Draft · {generatedSkill.provider}</span></div><p>{generatedSkill.summary}</p><pre>{generatedSkill.instructions}</pre><button className="connect-btn" onClick={()=>activateSkill(generatedSkill.id)}>Approve and activate skill</button></div>}
          <div className="panel skill-library"><div className="panel-top"><div><span className="eyebrow">SKILL LIBRARY</span><h2>Reusable Forge skills</h2></div><span className="connection-state">{skills.length} saved</span></div>{skills.length?skills.map(x=><div className="source-row" key={x.id}><div className="source-icon"><BookOpen size={16}/></div><div><b>{x.name}</b><small>{x.category} · v{x.version} · {x.status}</small></div><span className="connection-state">{x.status}</span></div>):<div className="empty"><Sparkles size={22}/><b>Your skills will live here</b><p>Generate your first skill from a learning source.</p></div>}</div>
        </> : active==='Developer workspace' ? <>
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR AI DEVELOPMENT ENVIRONMENT</div><h1>Build something<br/><span>remarkable.</span></h1><p className="intro">Your projects, AI agents and developer tools — together in one workspace.</p></div><div className="welcome-orb"><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/><div className="orb-core"><Command size={34}/></div></div></div>
          <section className="stats"><div className="stat"><span>ACTIVE PROJECT</span><b>{project}</b><small><GitBranch size={12}/> main branch</small></div><div className="stat"><span>AGENT TASKS</span><b>{tasks.length.toString().padStart(2,'0')}</b><small><Clock3 size={12}/> Session queue</small></div><div className="stat"><span>MODEL ROUTING</span><b>Multi-provider</b><small><Activity size={12}/> Fallback-ready design</small></div><div className="stat"><span>SPENDING MODE</span><b>₦0 upfront</b><small><ShieldCheck size={12}/> Paid calls disabled by default</small></div></section>
          <section className="build-grid"><div className="panel composer-panel"><div className="panel-top"><div><span className="eyebrow">START BUILDING</span><h2>What are we working on?</h2></div><span className="agent-badge"><span/> FORGE AGENT</span></div><div className="mode-tabs">{['Ask','Build','Debug','Autonomous'].map(m=><button className={mode===m?'active':''} onClick={()=>setMode(m)} key={m}>{m==='Ask'?<MessageSquare size={14}/>:m==='Debug'?<Zap size={14}/>:m==='Autonomous'?<Bot size={14}/>:<Code2 size={14}/>} {m}</button>)}</div><form onSubmit={submitTask}><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe what you want to build, fix or explore..."/><div className="composer-footer"><div><button type="button" className="subtle-btn" onClick={toggleVoiceInput}>{voiceListening?<MicOff size={14}/>:<Mic size={14}/>} {voiceListening?"Stop voice input":"Speak"}</button><button type="button" className="subtle-btn"><Paperclip size={14}/> Add context</button><button type="button" className="subtle-btn"><FolderGit2 size={14}/> {project} <ChevronDown size={13}/></button></div><button className="send-btn" type="submit">Queue task <ArrowUp size={15}/></button></div></form><div className="composer-note"><ShieldCheck size={13}/> Tasks are queued locally in this preview; execution activates after secure provider setup.</div>{notice&&<div className="notice">{notice}</div>}</div>
          <div className="panel quick-panel"><div className="panel-top"><div><span className="eyebrow">QUICK ACCESS</span><h2>Developer tools</h2></div><MoreHorizontal size={18}/></div>{[{name:'GitHub repositories',desc:'Browse and manage your code',icon:Github},{name:'Cloudflare projects',desc:'Deploy and manage infrastructure',icon:Cloud},{name:'MCP connections',desc:'Connect external tools',icon:Plug},{name:'Terminal & preview',desc:'Cloud execution environment',icon:Terminal}].map(x=><button className="quick-link" key={x.name} onClick={()=>setActive(x.name.includes('GitHub')?'Connections':x.name.includes('Cloudflare')?'Connections':'Connections')}><Icon><x.icon size={17}/></Icon><span><b>{x.name}</b><small>{x.desc}</small></span><ChevronRight size={16}/></button>)}</div></section>
          <section className="lower-grid"><div className="panel"><div className="panel-top"><div><span className="eyebrow">RECENT ACTIVITY</span><h2>Task timeline</h2></div><button className="text-btn" onClick={()=>setActive('Agent tasks')}>View all <ChevronRight size={14}/></button></div>{tasks.length===0?<div className="empty"><div className="empty-icon"><Terminal size={19}/></div><b>Your workspace is ready</b><p>Your agent tasks and checkpoints will appear here.</p></div>:tasks.slice(0,4).map(t=><div className="task-row" key={t.id}><div className="task-icon"><Code2 size={15}/></div><div><b>{t.title}</b><small>{t.mode} · {t.status}</small>{t.result&&<button type="button" className="text-btn" onClick={()=>readTaskAloud(t.result)}><Volume2 size={12}/> Read response aloud</button>}</div><span className="queued">{t.status}</span></div>)}</div><div className="panel readiness"><div className="panel-top"><div><span className="eyebrow">SYSTEM CHECKLIST</span><h2>Connect your tools</h2></div><ShieldCheck size={18}/></div>{integrations.slice(0,3).map(x=><div className="ready-row" key={x.name}><span className="check"><Check size={12}/></span><span>{x.name}</span><small>{x.state}</small></div>)}<button className="text-btn" onClick={()=>setActive('Connections')}>Manage connections <ChevronRight size={14}/></button></div></section>
        </> : active==='Connections' ? <><div className="page-heading"><span className="eyebrow">INTEGRATION HUB</span><h1>Your tools.<br/><span>One agent.</span></h1><p>Connect the services Forge can use while it builds and maintains your projects.</p></div><div className="panel api-config"><div className="panel-top"><div><span className="eyebrow">PRIVATE API CONNECTION</span><h2>Connect your Forge Worker</h2></div><span className="connection-state">{apiStatus}</span></div><p>Enter the deployed Worker URL and its FORGE_ACCESS_TOKEN. The token stays in page memory and is not saved by this preview.</p><label>Worker API URL<input value={apiUrl} onChange={e=>setApiUrl(e.target.value)} placeholder="https://nexora-forge-api.your-subdomain.workers.dev" /></label><label>Forge access token<input type="password" value={apiToken} onChange={e=>setApiToken(e.target.value)} placeholder="Paste your FORGE_ACCESS_TOKEN" autoComplete="off" /></label><small className="source-disclaimer">The Worker URL is remembered on this device. Your access token stays only for this browser session and is cleared when the session ends.</small><div className="api-actions"><button className="connect-btn" onClick={testApi}>Test API connection</button><button className="connect-btn" onClick={loadRepos}>Fetch GitHub repositories</button></div>{repos.length>0&&<div className="repo-list">{repos.map(r=><div key={r.id}><Github size={14}/><span>{r.name}</span><small>{r.private?'Private':'Public'}</small></div>)}</div>}</div><div className="integration-grid">{integrations.map(x=><div className="panel integration-card" key={x.name}><div className={'integration-icon '+x.tone}><x.icon size={21}/></div><div className="integration-title"><h3>{x.name}</h3><span className="connection-state">{x.state}</span></div><p>{x.detail}</p><button className="connect-btn" onClick={()=>x.name==='GitHub'?loadRepos():setNotice(x.name+' requires its official server-side credentials and permissions.')}>{x.name==='GitHub'?'Load repositories':'Configure'} <ChevronRight size={14}/></button></div>)}</div><div className="panel security-note"><ShieldCheck size={18}/><div><b>Permission-first connections</b><p>Each integration will have scoped permissions, encrypted credentials and an activity log. No API secrets belong in browser storage.</p></div></div></> : active==='Model providers' ? <><div className="page-heading"><span className="eyebrow">MODEL ROUTER</span><h1>Never depend on<br/><span>one model.</span></h1><p>Provider adapters, quota-aware routing and resumable tasks.</p></div><div className="provider-grid">{['Cloudflare Workers AI','OpenAI API','Anthropic Claude','OpenAI-compatible endpoint'].map((x,i)=><div className="panel provider-card"><div className="provider-number">0{i+1}</div><h3>{x}</h3><p>{i===0?'Free allocation where available; model and daily limits apply.':'Optional provider. Requires your own API credentials and may incur charges.'}</p><span className="connection-state">{i===0?'Free-tier candidate':'Not connected'}</span><button className="connect-btn" onClick={()=>setNotice('Provider setup is not active in this UI foundation yet.')}>Provider settings</button></div>)}</div></> : active==='Agent tasks' ? <><div className="page-heading"><span className="eyebrow">TASK CONTROL</span><h1>Agent <span>tasks.</span></h1><p>Saved task requests and execution checkpoints.</p></div><div className="panel task-list">{tasks.length?tasks.map(t=><div className="task-row" key={t.id}><div className="task-icon"><Code2 size={15}/></div><div><b>{t.title}</b><small>{t.mode} · {t.status}</small></div><span className="queued">QUEUED</span></div>):<div className="empty"><Bot size={22}/><b>No tasks yet</b><p>Start with a task from your workspace.</p></div>}</div></> : active==='Usage & limits' ? <><div className="page-heading"><span className="eyebrow">COST CONTROL</span><h1>Stay in <span>control.</span></h1><p>Free-first usage policy. Paid provider requests remain off until explicitly enabled.</p></div><div className="panel usage-card"><div><span className="eyebrow">INITIAL SPENDING CAP</span><h2>₦0</h2><p>No paid API usage should occur without your explicit opt-in.</p></div><ShieldCheck size={30}/></div></> : <div className="page-heading"><span className="eyebrow">PROJECTS</span><h1>Your <span>projects.</span></h1><p>Connect a GitHub repository to begin working with your code.</p><div className="panel repo-placeholder"><Github size={25}/><b>Nexora-Forge</b><p>Repository: zainabsunusiibrahim1111-dotcom/Nexora-Forge</p><span className="connection-state">Repository access verified</span></div></div>}
        <footer>© 2026 NEXORA ONE <span>BUILT FOR INDEPENDENT BUILDERS</span><span>FREE-FIRST BY DESIGN</span></footer>
      </div>
    </main>
  </div>
}

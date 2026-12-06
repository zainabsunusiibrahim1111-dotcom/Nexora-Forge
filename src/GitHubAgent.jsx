import { useState } from 'react'
import { GitBranch, Github, ShieldCheck, Sparkles, FileCode2, RefreshCw, CheckCircle2, AlertTriangle, Folder, ChevronDown, ChevronRight, BrainCircuit, TerminalSquare, Files, ListChecks, Clock3, Cloud, Copy, ExternalLink } from 'lucide-react'

export default function GitHubAgent({ forgeApi, onNotice }) {
  const [repo,setRepo]=useState('zainabsunusiibrahim1111-dotcom/Nexora-Forge')
  const [baseBranch,setBaseBranch]=useState('main')
  const [branchName,setBranchName]=useState('forge/approved-'+Date.now())
  const [request,setRequest]=useState('')
  const [tree,setTree]=useState([])
  const [selected,setSelected]=useState([])
  const [loadingTree,setLoadingTree]=useState(false)
  const [busy,setBusy]=useState(false)
  const [proposal,setProposal]=useState(null)
  const [applied,setApplied]=useState(null)
  const [error,setError]=useState('')
  const [activeTab,setActiveTab]=useState('Plan')
  const [expanded,setExpanded]=useState({})
  const [terminalCommand,setTerminalCommand]=useState('build')
  const [workspaceRun,setWorkspaceRun]=useState(null)
  const [workspaceBusy,setWorkspaceBusy]=useState(false)
  const [workspaceError,setWorkspaceError]=useState('')

  async function loadTree(){
    setLoadingTree(true);setError('')
    try{
      const data=await forgeApi('/api/github/tree?repo='+encodeURIComponent(repo)+'&branch='+encodeURIComponent(baseBranch))
      const files=(data.tree||[]).filter(x=>!/(^|\/)(node_modules|dist|\.git)(\/|$)/.test(x.path)&&!x.path.endsWith('.lock')&&x.type==='blob').slice(0,250)
      setTree(files)
      setSelected(prev=>prev.filter(p=>files.some(x=>x.path===p)))
      onNotice('Loaded '+files.length+' repository files. Select the files Forge is allowed to edit.')
    }catch(e){setError(e.message)}
    finally{setLoadingTree(false)}
  }
  function togglePath(path){setSelected(prev=>prev.includes(path)?prev.filter(x=>x!==path):prev.length<8?[...prev,path]:prev)}
  async function makeProposal(e){
    e.preventDefault();setBusy(true);setError('');setProposal(null);setApplied(null)
    try{
      const data=await forgeApi('/api/github/agent/propose?repo='+encodeURIComponent(repo),{method:'POST',body:JSON.stringify({repo,baseBranch,paths:selected,request})})
      setProposal(data);setActiveTab('Diff')
    }catch(e){setError(e.message)}
    finally{setBusy(false)}
  }
  async function applyProposal(){
    if(!proposal)return
    const ok=window.confirm('Apply these '+proposal.files.length+' approved file change(s) to a NEW branch named '+branchName+'? The base branch will not be modified.')
    if(!ok)return
    setBusy(true);setError('')
    try{
      const data=await forgeApi('/api/github/agent/apply?repo='+encodeURIComponent(repo),{method:'POST',body:JSON.stringify({approved:true,repo,baseBranch,branchName,files:proposal.files})})
      setApplied(data);onNotice('Approved changes committed to '+data.branch+'.')
    }catch(e){setError(e.message)}
    finally{setBusy(false)}
  }
  async function startWorkspaceRun(e){
    e?.preventDefault()
    if(!terminalCommand.trim())return
    const approved=window.confirm('Run this command in a temporary GitHub-hosted Linux runner for '+baseBranch+'? The runner has read-only repository access, no deployment secrets and a 10-minute job limit. Commands can access the public internet.')
    if(!approved)return
    setWorkspaceBusy(true);setWorkspaceError('');setWorkspaceRun(null)
    try{
      const runLabel=crypto.randomUUID().replace(/-/g,'')
      const accepted=await forgeApi('/api/github/workspace/run?repo='+encodeURIComponent(repo),{method:'POST',body:JSON.stringify({approved:true,repo,ref:baseBranch,command:terminalCommand.trim(),runLabel})})
      setWorkspaceRun({runLabel,ref:baseBranch,status:'queued',message:accepted.message})
      onNotice('Cloud workspace request accepted. Refresh status in a few seconds.')
    }catch(e){setWorkspaceError(e.message)}
    finally{setWorkspaceBusy(false)}
  }
  async function refreshWorkspaceRun(){
    if(!workspaceRun?.runLabel)return
    setWorkspaceBusy(true);setWorkspaceError('')
    try{
      const data=await forgeApi('/api/github/workspace/run?repo='+encodeURIComponent(repo)+'&runLabel='+encodeURIComponent(workspaceRun.runLabel)+'&ref='+encodeURIComponent(workspaceRun.ref))
      setWorkspaceRun({...workspaceRun,...data})
    }catch(e){setWorkspaceError(e.message)}
    finally{setWorkspaceBusy(false)}
  }
  const selectedFiles=tree.filter(file=>selected.includes(file.path))
  const folders=[...new Set(tree.map(file=>file.path.split('/')[0]))]
  return <div className="github-agent forge-workbench">
    <div className="forge-workbench-top">
      <div className="forge-workbench-title"><div className="forge-github-mark"><Github size={25}/></div><div><span className="eyebrow">NEXORA FORGE · ENGINEERING</span><h1>GitHub Coding Agent</h1><p>Smart code changes. Always under your control.</p></div></div>
      <div className="forge-top-controls"><span className="forge-provider"><Cloud size={14}/> Workers AI · Auto</span><span className="forge-approval-pill"><ShieldCheck size={14}/> Changes require approval</span></div>
    </div>
    <div className="forge-repo-bar">
      <label className="forge-repo-input"><Github size={16}/><input value={repo} onChange={e=>setRepo(e.target.value)} aria-label="Repository name"/></label>
      <label className="forge-branch-select"><GitBranch size={15}/><input value={baseBranch} onChange={e=>setBaseBranch(e.target.value)} aria-label="Base branch"/></label>
      <button className="forge-load-btn" onClick={loadTree} disabled={loadingTree||!repo||!baseBranch}>{loadingTree?<RefreshCw className="spin" size={14}/>:<RefreshCw size={14}/>} {loadingTree?'Loading…':'Load repository'}</button>
      <span className={'forge-connection-state '+(tree.length?'connected':'')}>{tree.length?<><CheckCircle2 size={13}/> Repository loaded</>:'Awaiting connection'}</span>
    </div>
    <div className="forge-workbench-grid">
      <aside className="forge-file-panel">
        <div className="forge-panel-heading"><div><span className="eyebrow">PROJECT FILES</span><h2>Repository explorer</h2></div><Files size={17}/></div>
        {tree.length===0?<div className="forge-empty-files"><Folder size={25}/><b>No files loaded yet</b><p>Connect your Forge Worker in Connections, then load this repository.</p></div>:<div className="forge-tree">
          {folders.map(folder=><div key={folder} className="forge-folder-group"><button className="forge-folder" onClick={()=>setExpanded(p=>({...p,[folder]:p[folder]===false?true:false}))}><ChevronDown size={13} className={expanded[folder]===false?'collapsed':''}/><Folder size={15}/>{folder}</button>
            {expanded[folder]!==false&&tree.filter(file=>file.path.split('/')[0]===folder).map(file=><label className={'forge-file-choice '+(selected.includes(file.path)?'chosen':'')} key={file.path}><input type="checkbox" checked={selected.includes(file.path)} onChange={()=>togglePath(file.path)} disabled={!selected.includes(file.path)&&selected.length>=8}/><FileCode2 size={13}/><span title={file.path}>{file.path.includes('/')?file.path.slice(folder.length+1):file.path}</span><small>{Math.round((file.size||0)/1024*10)/10}k</small></label>)}
          </div>)}
        </div>}
        <div className="forge-file-footer"><span>{selected.length} of 8 files selected</span><span>Read/write scoped</span></div>
      </aside>
      <section className="forge-editor-column">
        <form className="forge-request-card" onSubmit={makeProposal}>
          <div className="forge-panel-heading"><div><span className="eyebrow">YOUR CODING REQUEST</span><h2>What should Forge build?</h2></div><Sparkles size={18}/></div>
          <textarea value={request} onChange={e=>setRequest(e.target.value)} placeholder="Describe the feature, bug fix or improvement. Include what must stay unchanged…"/>
          <div className="forge-request-footer"><span>{selected.length} selected file{selected.length===1?'':'s'} available to edit</span><button className="send-btn" type="submit" disabled={busy||!request.trim()||selected.length===0}>{busy?'Preparing proposal…':'Prepare proposal'} <Sparkles size={14}/></button></div>
        </form>
        <div className="forge-editor-card">
          <div className="forge-editor-tabs">{['Plan','Diff','Files'].map(tab=><button key={tab} className={activeTab===tab?'active':''} onClick={()=>setActiveTab(tab)}>{tab==='Plan'?<ListChecks size={14}/>:tab==='Diff'?<GitBranch size={14}/>:<Files size={14}/>} {tab}</button>)}</div>
          {activeTab==='Plan'&&<div className="forge-editor-content"><div className="forge-editor-summary"><BrainCircuit size={19}/><div><b>Ready to plan your change</b><p>Forge will inspect only the files you select, draft complete replacements, and show them here before anything is written.</p></div></div><div className="forge-plan-steps"><div><span>01</span><b>Understand request</b><small>Read your instructions and selected source files</small></div><div><span>02</span><b>Prepare code</b><small>Generate a proposal using the configured model</small></div><div><span>03</span><b>Review changes</b><small>Inspect every replacement before approval</small></div><div><span>04</span><b>Apply safely</b><small>Create a separate branch; never merge or deploy</small></div></div></div>}
          {activeTab==='Diff'&&<div className="forge-editor-content">{proposal?<><div className="forge-diff-heading"><div><b>Proposed file changes</b><small>{proposal.files.length} file(s) · not yet applied</small></div><span className="forge-diff-badge">Review required</span></div><p className="forge-proposal-summary">{proposal.summary}</p>{proposal.files.map(file=><details className="forge-diff-file" key={file.path} open><summary><FileCode2 size={14}/>{file.path}<span>{file.change}</span></summary><pre>{file.content}</pre></details>)}</>:<div className="forge-empty-files"><GitBranch size={24}/><b>No proposal to review</b><p>Submit a coding request to generate a reviewable proposal.</p></div>}</div>}
          {activeTab==='Files'&&<div className="forge-editor-content">{selectedFiles.length?selectedFiles.map(file=><div className="forge-selected-file" key={file.path}><FileCode2 size={15}/><span>{file.path}</span><small>{Math.round((file.size||0)/1024*10)/10} KB</small></div>):<div className="forge-empty-files"><Files size={24}/><b>No files selected</b><p>Choose up to eight files from the repository explorer.</p></div>}</div>}
        </div>
        {error&&<div className="forge-error"><AlertTriangle size={16}/>{error}</div>}
        {applied&&<div className="forge-success"><CheckCircle2 size={18}/><div><b>Changes committed to new branch</b><p>{applied.branch} · {applied.commit}</p><a href={applied.url} target="_blank" rel="noreferrer">Open GitHub branch <ExternalLink size={12}/></a></div></div>}
      </section>
      <aside className="forge-agent-panel">
        <div className="forge-panel-heading"><div className="forge-agent-avatar"><BrainCircuit size={25}/></div><div><h2>Forge Agent</h2><p>Planning, editing and reviewing your request</p></div></div>
        <div className="forge-agent-stages">{['Understand request','Plan changes','Edit files','Review results','Prepare summary'].map((stage,i)=><div className={'forge-agent-stage '+((proposal&&i<3)||(applied&&i<5)?'done':i===0?'current':'')} key={stage}><span>{((proposal&&i<3)||(applied&&i<5))?<CheckCircle2 size={13}/>:i===0?<span/>:null}</span><b>{stage}</b></div>)}</div>
        <div className="forge-execution-summary"><span className="eyebrow">EXECUTION SUMMARY</span><div><FileCode2 size={14}/>{selected.length} of 8 files selected</div><div><Clock3 size={14}/>Model response time varies</div><div><ShieldCheck size={14}/>Approval required</div></div>
        <label className="forge-branch-label">New working branch<input value={branchName} onChange={e=>setBranchName(e.target.value)} placeholder="forge/feature-name"/></label>
        <button className="forge-approve-btn" onClick={applyProposal} disabled={!proposal||busy||!!applied}>{busy?'Applying…':applied?'Changes applied':'Approve changes'} <CheckCircle2 size={15}/></button>
        <p className="forge-safety-copy">Approval creates a new branch. Base branch, production deployment and merge remain untouched.</p>
      </aside>
    </div>
    <div className="forge-terminal-preview forge-cloud-workspace">
      <div className="forge-terminal-heading"><div><TerminalSquare size={16}/><b>Cloud execution workspace</b><span>Ephemeral GitHub-hosted Linux runner</span></div><span className={workspaceRun?.conclusion==='success'?'forge-workspace-good':workspaceRun?.status==='in_progress'?'forge-workspace-running':'forge-terminal-offline'}>{workspaceRun?.conclusion||workspaceRun?.status||'Ready for setup'}</span></div>
      <form className="forge-workspace-form" onSubmit={startWorkspaceRun}>
        <label>Safe command preset for <b>{baseBranch}</b><select value={terminalCommand} onChange={e=>setTerminalCommand(e.target.value)}><option value="build">Build application · npm run build</option><option value="test">Run tests · npm test</option><option value="lint">Run lint · npm run lint</option><option value="audit">Dependency audit · npm audit</option><option value="worker-check">Check Worker syntax · node --check</option></select></label>
        <div className="forge-workspace-actions"><span>10-minute limit · read-only checkout · no deploy secrets</span><button className="send-btn" type="submit" disabled={workspaceBusy||!terminalCommand.trim()}>{workspaceBusy?'Starting…':'Run in cloud'} <TerminalSquare size={14}/></button></div>
      </form>
      {workspaceRun&&<div className="forge-workspace-result">
        <div className="forge-workspace-result-head"><b>Run status</b><button type="button" className="forge-load-btn" onClick={refreshWorkspaceRun} disabled={workspaceBusy}><RefreshCw size={13}/> Refresh</button></div>
        <p>{workspaceRun.message||('Status: '+workspaceRun.status+(workspaceRun.conclusion?' · '+workspaceRun.conclusion:''))}</p>
        {workspaceRun.jobs?.map((step,i)=><div className="forge-workspace-step" key={i}><span>{step.name}</span><small>{step.conclusion||step.status}</small></div>)}
        {workspaceRun.html_url&&<a href={workspaceRun.html_url} target="_blank" rel="noreferrer">Open full logs in GitHub Actions <ExternalLink size={12}/></a>}
      </div>}
      {workspaceError&&<div className="forge-error"><AlertTriangle size={15}/>{workspaceError}</div>}
      <div className="forge-terminal-body"><span>zainab@forge:~$</span> {workspaceRun?.status==='completed'?(workspaceRun.conclusion==='success'?'Command completed successfully.':'Command finished: '+workspaceRun.conclusion):workspaceRun?'Runner '+workspaceRun.status+'. Refresh to check progress.':'Ready to request an isolated cloud runner.'}<span className="forge-cursor">_</span></div>
    </div>
    <p className="forge-workbench-disclaimer"><ShieldCheck size={13}/> Each run uses a disposable GitHub-hosted runner. No production secrets are passed to commands. Review command content before approval. GitHub Actions usage quotas and repository permissions apply; this is not an interactive persistent SSH terminal.</p>
  </div>
}

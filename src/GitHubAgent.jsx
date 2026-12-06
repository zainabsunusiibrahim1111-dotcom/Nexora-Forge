import { useState } from 'react'
import { GitBranch, Github, ShieldCheck, Sparkles, FileCode2, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react'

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

  async function loadTree(){
    setLoadingTree(true);setError('')
    try{
      const data=await forgeApi('/api/github/tree?repo='+encodeURIComponent(repo)+'&branch='+encodeURIComponent(baseBranch))
      const files=(data.tree||[]).filter(x=>!/(^|\/)(node_modules|dist|\.git)(\/|$)/.test(x.path)&&!x.path.endsWith('.lock')).slice(0,250)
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
      setProposal(data)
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
  return <div className="github-agent">
    <div className="page-heading"><span className="eyebrow">REPOSITORY ENGINEERING</span><h1>Forge can now<br/><span>work with code.</span></h1><p>Inspect selected files, prepare a reviewable code proposal, then apply it to a separate GitHub branch with your approval.</p></div>
    <div className="panel api-config">
      <div className="panel-top"><div><span className="eyebrow">01 · REPOSITORY</span><h2>Choose where to work</h2></div><Github size={20}/></div>
      <label>Repository (owner/name)<input value={repo} onChange={e=>setRepo(e.target.value)} placeholder="owner/repository"/></label>
      <div className="form-grid"><label>Base branch<input value={baseBranch} onChange={e=>setBaseBranch(e.target.value)}/></label><label>New working branch<input value={branchName} onChange={e=>setBranchName(e.target.value)}/></label></div>
      <button className="connect-btn" onClick={loadTree} disabled={loadingTree||!repo||!baseBranch}>{loadingTree?'Loading repository…':'Load repository files'} <RefreshCw size={14}/></button>
      {tree.length>0&&<div className="file-picker"><div className="panel-top"><div><span className="eyebrow">SELECT EDITABLE FILES</span><h2>{selected.length} of 8 selected</h2></div></div>{tree.map(file=><label className="file-choice" key={file.path}><input type="checkbox" checked={selected.includes(file.path)} onChange={()=>togglePath(file.path)} disabled={!selected.includes(file.path)&&selected.length>=8}/><FileCode2 size={14}/><span>{file.path}</span><small>{Math.round(file.size/1024*10)/10} KB</small></label>)}</div>}
    </div>
    <form className="panel composer-panel" onSubmit={makeProposal}>
      <div className="panel-top"><div><span className="eyebrow">02 · CODING REQUEST</span><h2>Tell Forge what to change</h2></div><Sparkles size={19}/></div>
      <textarea value={request} onChange={e=>setRequest(e.target.value)} placeholder="Example: Improve the mobile navigation. Keep the existing visual style and do not change unrelated pages."/>
      <div className="composer-footer"><span className="composer-note">Forge can only propose edits to the files you selected.</span><button className="send-btn" type="submit" disabled={busy||!request.trim()||selected.length===0}>{busy?'Preparing…':'Prepare code proposal'} <Sparkles size={14}/></button></div>
    </form>
    {error&&<div className="panel security-note"><AlertTriangle size={18}/><p>{error}</p></div>}
    {proposal&&<div className="panel generated-skill">
      <div className="panel-top"><div><span className="eyebrow">03 · REVIEW BEFORE APPLYING</span><h2>Proposed changes</h2></div><span className="connection-state">Not applied</span></div>
      <p>{proposal.summary}</p>
      {proposal.files.map(file=><details className="proposal-file" key={file.path}><summary><FileCode2 size={14}/> {file.path} <span>{file.change}</span></summary><pre>{file.content}</pre></details>)}
      <div className="security-note"><ShieldCheck size={18}/><div><b>Approval required</b><p>Forge will create a new branch and commit only these reviewed files. It will not merge, deploy, or run tests.</p></div></div>
      <button className="send-btn" onClick={applyProposal} disabled={busy||!!applied}>{busy?'Applying…':'Approve & apply to new branch'} <GitBranch size={15}/></button>
    </div>}
    {applied&&<div className="panel security-note"><CheckCircle2 size={20}/><div><b>Changes committed</b><p>Branch: {applied.branch} · Commit: {applied.commit}</p><a href={applied.url} target="_blank" rel="noreferrer">Open GitHub branch</a></div></div>}
  </div>
}

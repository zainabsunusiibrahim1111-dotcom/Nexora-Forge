import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Check, Clock3, Plus, ShieldCheck, Sparkles, Target, Trash2, BriefcaseBusiness, UserRound, ChevronRight } from 'lucide-react'

const initialBusinesses = [
  { id:'nexora', name:'Nexora', type:'AI, software & automation', focus:'Product development, demos and customer acquisition' },
  { id:'lissafi', name:'Lissafi', type:'Fintech & retail operations', focus:'Payment reconciliation, fraud detection and merchant growth' }
]

export default function PersonalManager({ forgeApi, onNotice }) {
  const [profile,setProfile]=useState({ preferredName:'', timezone:'Africa/Lagos', workingHours:'', goals:'', routines:'', boundaries:'', personalNotes:'' })
  const [businesses,setBusinesses]=useState(initialBusinesses)
  const [items,setItems]=useState([])
  const [task,setTask]=useState('')
  const [taskArea,setTaskArea]=useState('Personal')
  const [priority,setPriority]=useState('Important')
  const [brief,setBrief]=useState('')
  const [busy,setBusy]=useState(false)
  const [tab,setTab]=useState('Today')
  const storageKey='nexora-forge-personal-manager-v1'

  useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');if(saved.profile)setProfile(saved.profile);if(saved.businesses)setBusinesses(saved.businesses);if(saved.items)setItems(saved.items);if(saved.brief)setBrief(saved.brief)}catch{}},[])
  useEffect(()=>{try{localStorage.setItem(storageKey,JSON.stringify({profile,businesses,items,brief,updatedAt:new Date().toISOString()}))}catch{onNotice?.('Could not save manager data in this browser.') }},[profile,businesses,items,brief])
  const today=new Date().toLocaleDateString('en-NG',{weekday:'long',day:'numeric',month:'long'})
  const completed=items.filter(x=>x.done).length
  const open=items.filter(x=>!x.done)
  const priorities=useMemo(()=>open.filter(x=>x.priority==='Critical'||x.priority==='Important'),[open])

  function addTask(e){e.preventDefault();if(!task.trim())return;setItems(prev=>[{id:Date.now(),title:task.trim(),area:taskArea,priority,done:false,createdAt:new Date().toISOString()},...prev]);setTask('')}
  function toggle(id){setItems(prev=>prev.map(x=>x.id===id?{...x,done:!x.done}:x))}
  function remove(id){setItems(prev=>prev.filter(x=>x.id!==id))}
  async function createBrief(){
    setBusy(true)
    try{
      const context={date:today,profile,businesses,openTasks:open,completedTasks:completed}
      const result=await forgeApi('/api/chat',{method:'POST',body:JSON.stringify({provider:'auto',messages:[
        {role:'system',content:'You are Forge, a calm and highly capable personal chief of staff. Create a realistic daily briefing and time-blocked plan. Respect the user’s stated boundaries and working hours. Do not invent calendar events, deadlines, messages or facts. Clearly label recommendations and ask the user to confirm any assumptions. Balance personal commitments and business priorities. Keep the plan achievable.'},
        {role:'user',content:'Prepare my daily brief from this user-provided context. Return: morning brief, top 3 priorities, suggested schedule with buffers, risks/conflicts, and one thing that can wait. Context: '+JSON.stringify(context)}
      ]})})
      setBrief(result.text||'No brief returned.')
      onNotice?.('Daily brief generated using '+result.provider+'. It is a recommendation, not a connected calendar schedule.')
    }catch(error){onNotice?.(error.message)}
    finally{setBusy(false)}
  }

  return <div className="personal-manager">
    <div className="page-heading"><span className="eyebrow"><UserRound size={13}/> PERSONAL MANAGER</span><h1>Your life.<br/><span>In perspective.</span></h1><p>A private command centre for personal priorities, business responsibilities and a more intentional day.</p></div>
    <div className="manager-datebar"><div><CalendarDays size={16}/><b>{today}</b></div><span><ShieldCheck size={14}/> Your context stays under your control</span></div>
    <div className="manager-tabs">{['Today','Personal profile','Businesses'].map(x=><button className={tab===x?'active':''} onClick={()=>setTab(x)} key={x}>{x}</button>)}</div>
    {tab==='Today'?<>
      <div className="manager-stats"><div className="panel"><small>OPEN PRIORITIES</small><b>{open.length}</b><span>Across your life and work</span></div><div className="panel"><small>COMPLETED</small><b>{completed}</b><span>Tasks checked off today</span></div><div className="panel"><small>IMPORTANT ITEMS</small><b>{priorities.length}</b><span>Critical or important</span></div></div>
      <div className="manager-columns">
        <section className="panel manager-task-panel"><div className="panel-top"><div><span className="eyebrow">YOUR DAY</span><h2>Priority list</h2></div><Target size={18}/></div>
          <form className="manager-add" onSubmit={addTask}><input value={task} onChange={e=>setTask(e.target.value)} placeholder="Add a personal or business task…"/><div className="manager-add-controls"><select value={taskArea} onChange={e=>setTaskArea(e.target.value)}><option>Personal</option>{businesses.map(b=><option key={b.id}>{b.name}</option>)}</select><select value={priority} onChange={e=>setPriority(e.target.value)}><option>Critical</option><option>Important</option><option>Normal</option><option>Whenever</option></select><button className="send-btn" type="submit"><Plus size={14}/> Add</button></div></form>
          {items.length?items.map(x=><div className={'manager-task '+(x.done?'is-done':'')} key={x.id}><button className="manager-check" onClick={()=>toggle(x.id)}>{x.done&&<Check size={13}/>}</button><div><b>{x.title}</b><small>{x.area} · {x.priority}</small></div><button className="manager-delete" onClick={()=>remove(x.id)} aria-label="Delete task"><Trash2 size={14}/></button></div>):<div className="empty"><Target size={22}/><b>Your day starts here</b><p>Add the things you need to move forward today.</p></div>}
        </section>
        <section className="panel manager-brief-panel"><div className="panel-top"><div><span className="eyebrow">CHIEF OF STAFF</span><h2>Daily briefing</h2></div><Clock3 size={18}/></div><p>Forge reviews the context you have chosen to share and suggests a realistic plan. It does not know your calendar unless you connect it.</p><button className="send-btn" onClick={createBrief} disabled={busy}>{busy?'Preparing your brief…':'Prepare my day'} <Sparkles size={14}/></button>{brief?<pre className="manager-brief">{brief}</pre>:<div className="manager-brief-empty">Your morning brief will appear here, with priorities, suggested focus blocks and what can wait.</div>}</section>
      </div>
    </>:tab==='Personal profile'?<div className="panel manager-profile-panel"><div className="panel-top"><div><span className="eyebrow">YOUR PRIVATE CONTEXT</span><h2>What should Forge know?</h2></div><ShieldCheck size={18}/></div><p className="manager-helper">Only add information you want Forge to use. You can edit or clear these details at any time. This initial version saves in this browser only.</p>
      <div className="manager-form-grid"><label>Preferred name<input value={profile.preferredName} onChange={e=>setProfile({...profile,preferredName:e.target.value})} placeholder="How should Forge address you?"/></label><label>Time zone<input value={profile.timezone} onChange={e=>setProfile({...profile,timezone:e.target.value})} placeholder="Africa/Lagos"/></label><label>Working hours<input value={profile.workingHours} onChange={e=>setProfile({...profile,workingHours:e.target.value})} placeholder="e.g. Weekdays, 9am–2pm"/></label><label>Goals<textarea rows={3} value={profile.goals} onChange={e=>setProfile({...profile,goals:e.target.value})} placeholder="Personal, learning, creative and professional goals…"/></label><label>Routines and preferences<textarea rows={3} value={profile.routines} onChange={e=>setProfile({...profile,routines:e.target.value})} placeholder="Routines and planning preferences you want Forge to respect…"/></label><label>Boundaries<textarea rows={3} value={profile.boundaries} onChange={e=>setProfile({...profile,boundaries:e.target.value})} placeholder="What should Forge avoid, not assume or never do without asking?"/></label><label className="wide">Other context you choose to share<textarea rows={4} value={profile.personalNotes} onChange={e=>setProfile({...profile,personalNotes:e.target.value})} placeholder="Responsibilities, important dates, preferences or context that helps Forge support you…"/></label></div><div className="manager-privacy"><ShieldCheck size={16}/><span>Personal and business context should remain separate. Calendar, email and contacts are not accessed in this version.</span></div><button className="connect-btn" onClick={()=>{setProfile({preferredName:'',timezone:'Africa/Lagos',workingHours:'',goals:'',routines:'',boundaries:'',personalNotes:''});setItems([]);setBrief('');onNotice?.('Local personal manager data cleared from this browser.')}}>Clear local personal data</button>
    </div>:<div className="manager-business-grid">{businesses.map((b,i)=><div className="panel manager-business-card" key={b.id}><div className="studio-feature-icon"><BriefcaseBusiness size={19}/></div><span className="eyebrow">BUSINESS WORKSPACE 0{i+1}</span><h2>{b.name}</h2><p>{b.type}</p><label>Current focus<textarea rows={3} value={b.focus} onChange={e=>setBusinesses(prev=>prev.map(x=>x.id===b.id?{...x,focus:e.target.value}:x))}/></label><div className="manager-privacy"><ShieldCheck size={14}/> Separate business context</div></div>)}<div className="panel manager-business-card manager-business-add"><Plus size={22}/><b>Add another business</b><p>Give each venture its own goals, projects, customers, brand voice and priorities.</p><button className="connect-btn" onClick={()=>setBusinesses(prev=>[...prev,{id:'business-'+Date.now(),name:'New business',type:'Business profile',focus:'Define this business focus'}])}>Add business workspace</button></div></div>}
    <p className="manager-disclaimer">Initial prototype: data is saved locally in this browser. Cross-device memory, scheduled briefings, calendar sync and proactive reminders need authenticated cloud storage and approved integrations.</p>
  </div>
}

import { useEffect, useMemo, useState } from 'react'
import { Instagram, Music2, MessageCircle, Phone, CalendarDays, Send, Sparkles, ShieldCheck, Clock3, Plus, Copy, Users, Headphones } from 'lucide-react'

const channels = [
  { id: 'Instagram', icon: Instagram, note: 'Professional accounts · Meta permissions' },
  { id: 'TikTok', icon: Music2, note: 'Content Posting API · eligibility and audit' },
  { id: 'WhatsApp', icon: MessageCircle, note: 'WhatsApp Business Platform · opt-in required' },
  { id: 'Calls', icon: Phone, note: 'Business telephony provider required' },
]
const stages = ['Draft', 'Needs review', 'Approved']
const readLocal = (key) => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : [] } catch { return [] } }
export default function SocialCommand({ forgeApi, onNotice }) {
  const [channel, setChannel] = useState('Instagram')
  const [tab, setTab] = useState('Overview')
  const [brand, setBrand] = useState('Nexora')
  const [format, setFormat] = useState('Short-form video')
  const [goal, setGoal] = useState('Build awareness')
  const [brief, setBrief] = useState('')
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [items, setItems] = useState(() => readLocal('forge-social-drafts-v1'))
  const [replyContext, setReplyContext] = useState('')
  const [reply, setReply] = useState('')
  const [callScenario, setCallScenario] = useState('New customer enquiry')
  const [callScript, setCallScript] = useState('')
  const [consent, setConsent] = useState(false)
  const [contact, setContact] = useState('')
  const [contactNote, setContactNote] = useState('')
  const [contacts, setContacts] = useState(() => readLocal('forge-social-leads-v1'))
  const [selectedStage, setSelectedStage] = useState('Draft')
  const count = useMemo(() => items.length, [items])
  useEffect(() => { try { localStorage.setItem('forge-social-drafts', JSON.stringify(items)) } catch { onNotice('Browser storage is full; remove older drafts.') } }, [items])
  useEffect(() => { try { localStorage.setItem('forge-social-leads', JSON.stringify(contacts)) } catch { onNotice('Browser storage is full; remove older lead entries.') } }, [contacts])
  useEffect(() => { try { localStorage.setItem('forge-social-drafts-v1', JSON.stringify(items)) } catch { onNotice('Draft storage is full or unavailable. Export or copy important work.') } }, [items])
  useEffect(() => { try { localStorage.setItem('forge-social-leads-v1', JSON.stringify(contacts)) } catch { onNotice('Lead storage is full or unavailable. Export important records.') } }, [contacts])
  async function generateCopy() {
    if (!brief.trim()) { onNotice('Add a short content brief first.'); return }
    setBusy(true)
    try {
      const result = await forgeApi('/api/chat', { method: 'POST', body: JSON.stringify({
        provider: 'auto',
        messages: [
          { role: 'system', content: 'You are the senior social media and customer communications strategist for a Nigerian business. Create original, platform-aware content. Do not invent product features, prices, results, testimonials, customer stories or guarantees. Keep the response ready to edit and clearly label any assumptions. Do not claim to publish or send anything.' },
          { role: 'user', content: 'Brand: '+brand+'\\nChannel: '+channel+'\\nFormat: '+format+'\\nObjective: '+goal+'\\nBrief: '+brief+'\\nCreate a polished draft with hook, body, CTA and relevant production notes. Respect platform conventions.' }
        ]
      }) })
      setDraft(result.text || '')
      onNotice('Draft prepared with '+(result.provider || 'the connected model')+'. Nothing was published or sent.')
    } catch (error) { onNotice(error.message) }
    finally { setBusy(false) }
  }
  function saveDraft() {
    if (!draft.trim()) return
    setItems(prev => [{ id: Date.now(), channel, brand, format, text: draft, stage: selectedStage, created: new Date().toLocaleString() }, ...prev])
    setDraft('')
    onNotice('Saved on this device in this browser. Cloud sync is not connected.')
  }
  async function generateReply() {
    if (!replyContext.trim()) { onNotice('Paste the customer message or describe the conversation first.'); return }
    setBusy(true)
    try {
      const result = await forgeApi('/api/chat', { method: 'POST', body: JSON.stringify({ provider: 'auto', messages: [
        { role: 'system', content: 'You are a careful customer support agent. Draft a warm, concise reply. Never invent policy, stock, pricing, delivery promises or account facts. If information is missing, ask a clarifying question or mark it for a human. Do not send the reply.' },
        { role: 'user', content: 'Business: '+brand+'\\nChannel: '+channel+'\\nCustomer message/context: '+replyContext+'\\nDraft a helpful response and flag anything that needs human verification.' }
      ] }) })
      setReply(result.text || '')
      onNotice('Suggested reply created. Review it before sending.')
    } catch (error) { onNotice(error.message) }
    finally { setBusy(false) }
  }
  async function buildCallFlow() {
    setBusy(true)
    try {
      const result = await forgeApi('/api/chat', { method: 'POST', body: JSON.stringify({ provider: 'auto', messages: [
        { role: 'system', content: 'Design a safe AI receptionist call script for a small Nigerian business. Include greeting, consent/notice if recording is contemplated, intent questions, verified FAQ placeholders, lead capture only with permission, human handoff, and close. Never pretend to be human or make unsupported promises. This is a script draft, not a live phone agent.' },
        { role: 'user', content: 'Business: '+brand+'\\nCall scenario: '+callScenario+'\\nCreate a practical call flow with spoken wording and escalation conditions.' }
      ] }) })
      setCallScript(result.text || '')
      onNotice('Receptionist call flow drafted. No calls are connected.')
    } catch (error) { onNotice(error.message) }
    finally { setBusy(false) }
  }
  return <div className="social-command">
    <div className="page-heading"><span className="eyebrow">SOCIAL & COMMUNICATIONS COMMAND</span><h1>Every conversation.<br/><span>Handled with care.</span></h1><p>Plan content, prepare customer replies, organise leads and design your AI receptionist workflow across your business channels.</p></div>
    <div className="social-status-strip"><div><ShieldCheck size={17}/><span><b>Draft-first workspace</b><small>No messages, posts or calls are sent from this screen</small></span></div><span className="connection-state">External accounts not connected</span></div>
    <div className="social-channel-grid">{channels.map(x=><button key={x.id} className={'panel social-channel '+(channel===x.id?'active':'')} onClick={()=>setChannel(x.id)}><x.icon size={20}/><b>{x.id}</b><small>{x.note}</small><span>{x.id==='Calls'?'Provider needed':'Official API connection needed'}</span></button>)}</div>
    <div className="kdp-tabs social-tabs">{['Overview','Content planner','Inbox assistant','AI receptionist','Leads'].map(x=><button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</div>
    {tab==='Overview'&&<div className="social-overview-grid">
      <div className="panel social-panel"><span className="eyebrow">YOUR CHANNELS</span><h2>One command centre</h2><p>Each platform is connected separately through its official API. Forge will show what permissions are available before enabling actions.</p>{channels.map(x=><div className="social-connection-row" key={x.id}><x.icon size={16}/><span><b>{x.id}</b><small>{x.note}</small></span><em>Not connected</em></div>)}</div>
      <div className="panel social-panel"><span className="eyebrow">WORK QUEUE</span><h2>{count} saved drafts</h2><p>Drafts created here are saved in this browser on this device. No scheduled publishing or inbox sync is active.</p><div className="social-mini-stats"><div><b>{count}</b><small>Drafts</small></div><div><b>{contacts.length}</b><small>Local leads</small></div><div><b>0</b><small>Sent by Forge</small></div></div></div>
    </div>}
    {tab==='Content planner'&&<div className="panel social-panel"><div className="panel-top"><div><span className="eyebrow">CONTENT WORKSHOP</span><h2>Prepare your next post</h2></div><CalendarDays size={19}/></div><div className="copy-form-grid">
      <label>Brand / workspace<select value={brand} onChange={e=>setBrand(e.target.value)}><option>Nexora</option><option>Lissafi</option><option>Personal author brand</option><option>Book / publishing</option></select></label>
      <label>Channel<select value={channel} onChange={e=>setChannel(e.target.value)}>{channels.map(x=><option key={x.id}>{x.id}</option>)}</select></label>
      <label>Format<select value={format} onChange={e=>setFormat(e.target.value)}><option>Short-form video</option><option>Carousel</option><option>Single image post</option><option>Story</option><option>WhatsApp status</option><option>Business update</option></select></label>
      <label>Objective<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Build awareness</option><option>Educate the audience</option><option>Generate enquiries</option><option>Promote a product</option><option>Build trust</option><option>Customer retention</option></select></label>
      <label className="wide">Creative brief<textarea rows={5} value={brief} onChange={e=>setBrief(e.target.value)} placeholder="What are we communicating? Include verified features, audience, offer and any facts that must remain exact."/></label>
    </div><button className="send-btn" disabled={busy} onClick={generateCopy}>{busy?'Preparing…':'Generate content draft'} <Sparkles size={14}/></button>
      {draft&&<div className="social-generated"><pre>{draft}</pre><div className="copy-result-actions"><button className="connect-btn" onClick={()=>navigator.clipboard?.writeText(draft).then(()=>onNotice('Copied draft.')).catch(()=>onNotice('Clipboard unavailable.'))}><Copy size={13}/> Copy</button><select value={selectedStage} onChange={e=>setSelectedStage(e.target.value)}>{stages.map(x=><option key={x}>{x}</option>)}</select><button className="connect-btn" onClick={saveDraft}>Save draft</button></div></div>}
    </div>}
    {tab==='Inbox assistant'&&<div className="panel social-panel"><span className="eyebrow">CUSTOMER REPLY ASSISTANT</span><h2>Respond thoughtfully</h2><p>Paste a message you received. Forge can draft a response and flag missing information; it cannot access your live inbox yet.</p><label className="social-field">Business<select value={brand} onChange={e=>setBrand(e.target.value)}><option>Nexora</option><option>Lissafi</option><option>Personal author brand</option><option>Book / publishing</option></select></label><label className="social-field">Channel<select value={channel} onChange={e=>setChannel(e.target.value)}>{channels.map(x=><option key={x.id}>{x.id}</option>)}</select></label><label className="social-field">Customer message / context<textarea rows={5} value={replyContext} onChange={e=>setReplyContext(e.target.value)} placeholder="Paste the message. Remove passwords, OTPs, bank details and other sensitive information."/></label><button className="send-btn" disabled={busy} onClick={generateReply}>{busy?'Drafting…':'Draft a reply'} <Sparkles size={14}/></button>{reply&&<div className="social-generated"><pre>{reply}</pre><button className="connect-btn" onClick={()=>navigator.clipboard?.writeText(reply).then(()=>onNotice('Copied reply.')).catch(()=>onNotice('Clipboard unavailable.'))}><Copy size={13}/> Copy reply</button></div>}</div>}
    {tab==='AI receptionist'&&<div className="panel social-panel"><div className="panel-top"><div><span className="eyebrow">VOICE & CALL AUTOMATION</span><h2>Design your receptionist</h2></div><Headphones size={20}/></div><p>Prepare the call flow before connecting a supported business telephony provider. Live inbound/outbound calling, call recording and transcription are not enabled.</p><label className="social-field">Business<select value={brand} onChange={e=>setBrand(e.target.value)}><option>Nexora</option><option>Lissafi</option><option>Personal author brand</option><option>Book / publishing</option></select></label><label className="social-field">Call scenario<select value={callScenario} onChange={e=>setCallScenario(e.target.value)}><option>New customer enquiry</option><option>Product / service questions</option><option>Appointment or booking request</option><option>Existing customer support</option><option>Lead qualification</option></select></label><button className="send-btn" disabled={busy} onClick={buildCallFlow}>{busy?'Designing…':'Generate receptionist flow'} <Sparkles size={14}/></button>{callScript&&<div className="social-generated"><pre>{callScript}</pre><button className="connect-btn" onClick={()=>navigator.clipboard?.writeText(callScript).then(()=>onNotice('Copied call flow.')).catch(()=>onNotice('Clipboard unavailable.'))}><Copy size={13}/> Copy call flow</button></div>}<div className="social-safety-note"><ShieldCheck size={16}/> Recording/transcription needs clear notice and compliance checks. AI identity, human handoff and emergency escalation must be designed before launch.</div></div>}
    {tab==='Leads'&&<div className="panel social-panel"><span className="eyebrow">LIGHTWEIGHT LEAD REGISTER</span><h2>Keep follow-ups organised</h2><p>Manual entries persist in this browser on this device. No contacts are imported or messaged automatically.</p><div className="copy-form-grid"><label>Contact / business<input value={contact} onChange={e=>setContact(e.target.value)} placeholder="Name or business"/></label><label>Notes / next action<input value={contactNote} onChange={e=>setContactNote(e.target.value)} placeholder="Asked for a demo; follow up Friday"/></label></div><label className="social-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> I have permission or another appropriate lawful basis to retain this contact for the stated follow-up.</label><button className="send-btn" onClick={()=>{if(!contact.trim()||!consent){onNotice('Add a contact and confirm an appropriate lawful basis before saving.');return}setContacts(p=>[{id:Date.now(),name:contact,note:contactNote},...p]);setContact('');setContactNote('');setConsent(false);onNotice('Lead saved on this device in this browser.')}}><Plus size={14}/> Add lead</button>{contacts.map(x=><div className="social-connection-row" key={x.id}><Users size={15}/><span><b>{x.name}</b><small>{x.note||'No notes'}</small></span></div>)}</div>}
    {tab==='Overview'&&<div className="panel social-safety-note"><ShieldCheck size={17}/> Every send, publish, call, bulk action, deletion and ad spend must require explicit permission. Official platform eligibility, approved scopes and possible usage fees apply.</div>}
    <p className="source-disclaimer">Current implementation: interactive planning, AI-assisted draft generation, reply suggestions, receptionist script drafting and browser-local draft/lead persistence. Not implemented: OAuth, live inboxes, social publishing/scheduling, analytics sync, WhatsApp webhooks, TikTok posting, telephony, recording or cloud persistence.</p>
  </div>
}

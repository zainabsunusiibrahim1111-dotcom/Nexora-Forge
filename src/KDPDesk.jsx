import { useMemo, useState } from 'react'
import { BookOpen, CheckCircle2, ClipboardCheck, ExternalLink, FileText, Search, ShieldCheck, Sparkles } from 'lucide-react'

const checks = [
  ['rights','I control the necessary copyright, image, font and other commercial-use rights.'],
  ['content','The manuscript and cover comply with KDP Content Guidelines.'],
  ['ai','I have correctly determined whether any text, images or translations are AI-generated or AI-assisted.'],
  ['metadata','Title, subtitle, author, series, description, keywords and categories are accurate and consistent.'],
  ['interior','The interior has been checked for margins, fonts, pagination, image quality and formatting.'],
  ['cover','The cover matches the selected format and current KDP template; title and author are readable.'],
  ['preview','I reviewed the Kindle Previewer or print preview and corrected all issues.'],
  ['isbn','ISBN choice and imprint details are correct for this format; no ISBN or barcode has been invented.'],
  ['pricing','Pricing, territories and royalty assumptions have been checked against current KDP options.'],
  ['final','I have personally reviewed the final files and all declarations before submitting.']
]
const sources = [
  ['Content Guidelines','https://kdp.amazon.com/en_US/help/topic/G200635600'],
  ['Metadata Guidelines','https://kdp.amazon.com/en_US/help/topic/G201097560'],
  ['Kindle Content Quality','https://kdp.amazon.com/en_US/help/topic/G200952510'],
  ['Kindle eBook Cover Guidelines','https://kdp.amazon.com/en_US/help/topic/G6GTK3T3NUHKLEFX'],
  ['Paperback Submission Guidelines','https://kdp.amazon.com/en_US/help/topic/G201857950']
]
export default function KDPDesk({forgeApi,onNotice}){
  const [book,setBook]=useState({title:'',subtitle:'',author:'Zainab Sunusi',format:'Paperback',genre:'',marketplace:'Amazon.com',trim:'6 × 9 in',pages:'',description:'',keywords:'',categories:'',aiText:'',aiImages:'',manuscriptNotes:'',coverNotes:''})
  const [done,setDone]=useState({})
  const [report,setReport]=useState('')
  const [busy,setBusy]=useState(false)
  const [tab,setTab]=useState('preflight')
  const complete=useMemo(()=>checks.filter(([id])=>done[id]).length,[done])
  function update(key,value){setBook(old=>({...old,[key]:value}))}
  async function review(){
    if(!book.title.trim()){onNotice?.('Enter the book title first.');return}
    setBusy(true);setReport('')
    try{
      const prompt=`Act as an experienced Amazon Kindle Direct Publishing production and policy-preflight specialist. Review only the information supplied; do not claim to access my KDP account or confirm Amazon approval. Flag every issue as BLOCKER, CHECK or SUGGESTION. Separate official policy requirements from production best practice and your recommendations. If current policy cannot be verified in this session, say so and direct me to the official source links; never guess.\n\nBOOK RECORD\n${JSON.stringify(book,null,2)}\n\nAUTHOR CHECKLIST\n${checks.map(([id,label])=>(done[id]?'[x] ':'[ ] ')+label).join('\n')}\n\nReview: metadata consistency, keyword/category relevance, description quality, rights, AI disclosure classification, format-specific interior and cover requirements, trim/page-count implications, ISBN, preview and submission readiness. Explain exactly what information or files are still missing. End with a prioritised next-step checklist. For AI disclosure, distinguish AI-generated text/images/translations from AI-assisted brainstorming/editing/proofreading; ask for clarification if facts are insufficient. Do not give a definitive disclosure answer on behalf of the author.`
      const res=await forgeApi('/api/chat',{method:'POST',body:JSON.stringify({provider:'auto',messages:[
        {role:'system',content:'You are NEXORA FORGE KDP Desk, a meticulous publishing operations specialist. Be precise and conservative. Never invent Amazon policy, approval status, royalties, ISBNs, sales, categories or account data. Current official KDP guidance takes precedence over memory. Acknowledge when you cannot verify a current rule.'},
        {role:'user',content:prompt}
      ]})})
      setReport(res.text||'No review returned.')
      onNotice?.('KDP preflight report created with '+res.provider+'. It is advisory; check current official KDP rules before submitting.')
    }catch(e){onNotice?.(e.message)}
    finally{setBusy(false)}
  }
  const progress=Math.round(complete/checks.length*100)
  return <div className="kdp-desk">
    <div className="page-heading"><span className="eyebrow"><BookOpen size={13}/> AMAZON KDP PUBLISHING DESK</span><h1>Publish with<br/><span>confidence and care.</span></h1><p>A book-by-book publishing control room for metadata, manuscripts, covers, policy checks and launch preparation.</p></div>
    <div className="kdp-stat-grid"><div className="panel kdp-stat"><small>FORMAT</small><b>{book.format}</b><span>Selected book edition</span></div><div className="panel kdp-stat"><small>PRE-FLIGHT</small><b>{complete}/{checks.length}</b><span>Checklist items confirmed</span></div><div className="panel kdp-stat"><small>READINESS</small><b>{progress}%</b><span>Author-confirmed checks only</span></div></div>
    <div className="kdp-tabs">{[['preflight','Book preflight'],['policy','Official KDP rules']].map(([id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}>{label}</button>)}</div>
    {tab==='preflight'?<>
      <div className="panel kdp-book-form"><div className="panel-top"><div><span className="eyebrow">TITLE RECORD</span><h2>Book details</h2></div><FileText size={18}/></div>
        <div className="kdp-form-grid">
          <label>Book title<input value={book.title} onChange={e=>update('title',e.target.value)} placeholder="Exact title as it appears on the cover"/></label>
          <label>Subtitle<input value={book.subtitle} onChange={e=>update('subtitle',e.target.value)} placeholder="Optional subtitle"/></label>
          <label>Author / contributor<input value={book.author} onChange={e=>update('author',e.target.value)}/></label>
          <label>Format<select value={book.format} onChange={e=>update('format',e.target.value)}>{['Kindle eBook','Paperback','Hardcover'].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Marketplace<select value={book.marketplace} onChange={e=>update('marketplace',e.target.value)}>{['Amazon.com','Amazon.co.uk','Amazon.ca','Amazon.com.au','Amazon.de','Amazon.co.jp','Other / multiple'].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Genre / category<input value={book.genre} onChange={e=>update('genre',e.target.value)} placeholder="e.g. Children's fantasy"/></label>
          {book.format!=='Kindle eBook'&&<><label>Trim size<input value={book.trim} onChange={e=>update('trim',e.target.value)} placeholder="e.g. 6 × 9 in"/></label><label>Interior page count<input value={book.pages} onChange={e=>update('pages',e.target.value)} placeholder="Final formatted page count"/></label></>}
          <label className="wide">Book description<textarea rows={5} value={book.description} onChange={e=>update('description',e.target.value)} placeholder="Paste your exact Amazon description."/></label>
          <label>Keywords<textarea rows={3} value={book.keywords} onChange={e=>update('keywords',e.target.value)} placeholder="One phrase per line"/></label>
          <label>Categories<textarea rows={3} value={book.categories} onChange={e=>update('categories',e.target.value)} placeholder="Current KDP category selections"/></label>
          <label>AI-generated text? Describe exactly what was generated<textarea rows={3} value={book.aiText} onChange={e=>update('aiText',e.target.value)} placeholder="Include any generated passages or translations; say none if none."/></label>
          <label>AI-generated images? Describe cover/interior artwork<textarea rows={3} value={book.aiImages} onChange={e=>update('aiImages',e.target.value)} placeholder="Describe AI-generated vs AI-assisted image work."/></label>
          <label>Manuscript / interior notes<textarea rows={3} value={book.manuscriptNotes} onChange={e=>update('manuscriptNotes',e.target.value)} placeholder="Formatting, fonts, margins, images, navigation, preview issues…"/></label>
          <label>Cover / rights notes<textarea rows={3} value={book.coverNotes} onChange={e=>update('coverNotes',e.target.value)} placeholder="Cover dimensions, assets, licences, bleed, spine and barcode area…"/></label>
        </div>
      </div>
      <div className="panel kdp-checklist"><div className="panel-top"><div><span className="eyebrow">AUTHOR CONFIRMATION</span><h2>Submission checklist</h2></div><span className="connection-state">{complete} of {checks.length} confirmed</span></div><div className="kdp-progress"><i style={{width:progress+'%'}}/></div>{checks.map(([id,label])=><label className="kdp-check" key={id}><input type="checkbox" checked={!!done[id]} onChange={e=>setDone(old=>({...old,[id]:e.target.checked}))}/><span>{label}</span></label>)}<p className="source-disclaimer">Checking a box records your own confirmation; it does not independently validate the file or guarantee KDP acceptance.</p></div>
      <button className="send-btn" disabled={busy||!book.title.trim()} onClick={review}>{busy?'Reviewing book details…':'Run KDP preflight review'} <Sparkles size={14}/></button>
      {report&&<div className="panel kdp-report"><div className="panel-top"><div><span className="eyebrow">KDP DESK · ADVISORY REPORT</span><h2>Preflight findings</h2></div><ClipboardCheck size={18}/></div><pre>{report}</pre></div>}
    </>:<div className="panel kdp-policy"><div className="panel-top"><div><span className="eyebrow">PRIMARY SOURCES</span><h2>Official KDP help centre</h2></div><ShieldCheck size={18}/></div><p>Forge should verify current requirements against Amazon's official help pages before each publication or update. These links are the starting points; rules can change.</p>{sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer"><span><b>{label}</b><small>{url}</small></span><ExternalLink size={14}/></a>)}<div className="kdp-warning"><ShieldCheck size={17}/><span>Forge does not log in to your KDP account, upload books, retrieve royalties or promise approval. Review all final files and declarations yourself in KDP.</span></div></div>}
    <div className="source-disclaimer">This first version runs an AI-assisted review of the details you enter. It does not upload files, inspect your live KDP account, save a cloud title library or independently verify every current policy rule.</div>
  </div>
}

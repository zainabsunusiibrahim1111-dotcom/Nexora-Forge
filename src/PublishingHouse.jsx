import { useState } from 'react'
import { BookOpen, CheckCircle2, FileText, ImagePlus, Layers3, PenLine, Ruler, Sparkles } from 'lucide-react'

export default function PublishingHouse({ mode='Editorial House', forgeApi, onNotice }) {
  const [genre,setGenre]=useState('Literary fiction')
  const [title,setTitle]=useState('')
  const [author,setAuthor]=useState('')
  const [synopsis,setSynopsis]=useState('')
  const [audience,setAudience]=useState('')
  const [direction,setDirection]=useState('')
  const [trim,setTrim]=useState('6 × 9 in')
  const [pages,setPages]=useState('')
  const [brief,setBrief]=useState('')
  const [busy,setBusy]=useState(false)
  const cover=mode==='Cover Studio'

  async function generate(){
    setBusy(true)
    try{
      const prompt=cover
       ? 'Act as a senior publishing art director. Create three distinct commercially legible book cover art directions for this actual book. Include visual concept, composition, palette, typography, hierarchy, genre signal, thumbnail test, series potential and production cautions. Do not invent awards, endorsements, ISBN or barcode. Keep title and author lettering editable. Book brief: '+JSON.stringify({title,author,genre,synopsis,audience,direction,trim,pages})
       : 'Act as a senior acquiring editor and developmental editor. Prepare a rigorous editorial assessment for this manuscript concept: audience promise, genre expectations, premise, strengths, structural risks, narrative questions, character/argument considerations, pacing, research needs and a prioritised editorial plan. Do not pretend to have read pages that were not supplied. Concept brief: '+JSON.stringify({title,author,genre,synopsis,audience})
      const result=await forgeApi('/api/chat',{method:'POST',body:JSON.stringify({provider:'auto',messages:[{role:'system',content:'You are a world-class publishing professional. Be specific, candid, commercially aware and craft-focused. Never fabricate facts, awards, market data or claims. Distinguish editorial judgement from verified research.'},{role:'user',content:prompt}]})})
      setBrief(result.text||'No result returned.')
      onNotice?.((cover?'Cover art direction':'Editorial assessment')+' created with '+result.provider+'. Review it as a draft.')
    }catch(e){onNotice?.(e.message)}
    finally{setBusy(false)}
  }

  return <div className="publishing-house">
    <div className="page-heading"><span className="eyebrow">{cover?<><ImagePlus size={13}/> BOOK COVER ART DIRECTION</>:<><BookOpen size={13}/> PUBLISHING & EDITORIAL HOUSE</>}</span><h1>{cover?<>A cover that<br/><span>belongs on a shelf.</span></>:<>Every manuscript<br/><span>deserves an editor.</span></>}</h1><p>{cover?'Genre-aware cover concepts, typography and print production planning.':'A complete editorial department for fiction, nonfiction, children’s books and professional publishing.'}</p></div>
    <div className="publishing-role-grid">{(cover?[
      ['01','Art direction','Concepts, visual metaphor, genre positioning and series identity'],
      ['02','Cover design','Illustration, typography, composition and readable hierarchy'],
      ['03','Print production','Trim, bleed, spine, safe zones and print-ready files']
    ]:[
      ['01','Developmental editor','Structure, plot, pacing, character arcs and reader promise'],
      ['02','Line editor','Voice, rhythm, clarity, dialogue and sentence craft'],
      ['03','Copyeditor & proofreader','Grammar, consistency, style sheets and final proof checks']
    ]).map(x=><div className="panel publishing-role" key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><p>{x[2]}</p></div>)}</div>
    <div className="panel publishing-brief"><div className="panel-top"><div><span className="eyebrow">{cover?'COVER DESIGN BRIEF':'EDITORIAL INTAKE'}</span><h2>{cover?'Tell us about the book':'Start with the manuscript'}</h2></div>{cover?<ImagePlus size={18}/>:<PenLine size={18}/>}</div>
      <div className="publishing-form-grid"><label>Book title<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title"/></label><label>Author name<input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Author name"/></label><label>Genre<select value={genre} onChange={e=>setGenre(e.target.value)}>{['Literary fiction','Fantasy','Romance','Mystery / thriller','Children’s book','Young adult','Memoir','Self-help','Religion / spirituality','Business','Poetry','Other nonfiction'].map(x=><option key={x}>{x}</option>)}</select></label><label>Target reader<input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="Who is this book for?"/></label>
      {cover&&<><label>Trim size<select value={trim} onChange={e=>setTrim(e.target.value)}>{['6 × 9 in','5 × 8 in','5.5 × 8.5 in','8.5 × 8.5 in','8.5 × 11 in','Custom — confirm printer template'].map(x=><option key={x}>{x}</option>)}</select></label><label>Page count<input value={pages} onChange={e=>setPages(e.target.value)} placeholder="Required for spine calculation"/></label></>}
      <label className="wide">Synopsis / manuscript description<textarea rows={6} value={synopsis} onChange={e=>setSynopsis(e.target.value)} placeholder="Describe the story, argument, themes, characters, reader promise and tone. Do not paste a whole manuscript here unless you intend to share it with the connected model."/></label>
      {cover&&<label className="wide">Visual direction and constraints<textarea rows={4} value={direction} onChange={e=>setDirection(e.target.value)} placeholder="Mood, colours, visual symbols, references, series style, elements to avoid…"/></label>}</div>
      <button className="send-btn" onClick={generate} disabled={busy||!title.trim()||!synopsis.trim()}>{busy?'Preparing…':cover?'Develop cover art directions':'Prepare editorial assessment'} <Sparkles size={14}/></button>
      <p className="source-disclaimer">{cover?'This creates written art directions, not a rendered cover image yet. Final full-wrap production requires the printer’s current template, confirmed page count, paper and barcode data.':'This is a concept-level assessment based only on the information provided. A real manuscript edit requires importing and reviewing the manuscript text.'}</p>
    </div>
    {brief&&<div className="panel publishing-result"><div className="panel-top"><div><span className="eyebrow">FORGE PROFESSIONAL REVIEW</span><h2>{cover?'Cover art direction':'Editorial report'}</h2></div><CheckCircle2 size={18}/></div><pre>{brief}</pre></div>}
    <div className="panel publishing-standards"><div className="panel-top"><div><span className="eyebrow">QUALITY CONTROL</span><h2>{cover?'Cover production checklist':'Editorial quality standard'}</h2></div><Layers3 size={18}/></div>{(cover?['Book accurately represented by the artwork','Title and author remain editable and readable at thumbnail size','Commercial-use rights confirmed for all assets','Correct trim, bleed, safe zones and spine width','Print proof reviewed before publication']:['Author voice and intentional style preserved','Structural issues separated from line-level edits','Tracked changes and version history retained','Names, dates, chronology and continuity checked','Proofread against final typeset pages']).map(x=><div className="publishing-check" key={x}><CheckCircle2 size={14}/>{x}</div>)}</div>
  </div>
}

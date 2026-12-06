import { useMemo, useState } from 'react'
import { Copy, PenTool, Sparkles, Check, RefreshCw } from 'lucide-react'

const brandDefaults = {
  'Personal author brand': 'Thoughtful, warm, intelligent, polished and sincere. Never generic or exaggerated.',
  'Nexora': 'Confident, modern, strategic, clear and premium. Explain technology in practical business language.',
  'Lissafi': 'Trustworthy, practical, reassuring and Nigerian-market aware. Focus on clear records and measurable value.',
  'Book / publishing': 'Immersive, emotionally intelligent, reader-focused and faithful to the book.',
  'New brand': 'Define a distinct voice from the brief. Do not assume a voice.'
}
const formats = ['Instagram caption','TikTok script','WhatsApp message','Website landing page','Product description','Email campaign','Advertisement','Book description / KDP blurb','Author bio','Newsletter','SEO article','Business proposal','Other']

export default function CopywritingStudio({ forgeApi, onNotice }) {
  const [brand,setBrand]=useState('Personal author brand')
  const [format,setFormat]=useState(formats[0])
  const [tone,setTone]=useState('Natural, premium and conversational')
  const [audience,setAudience]=useState('')
  const [goal,setGoal]=useState('Build trust and engagement')
  const [offer,setOffer]=useState('')
  const [proof,setProof]=useState('')
  const [cta,setCta]=useState('')
  const [brief,setBrief]=useState('')
  const [voice,setVoice]=useState(brandDefaults['Personal author brand'])
  const [result,setResult]=useState('')
  const [busy,setBusy]=useState(false)
  const [variant,setVariant]=useState('One polished final draft')

  const wordCount=useMemo(()=>result.trim()?result.trim().split(/\s+/).length:0,[result])
  function changeBrand(value){setBrand(value);setVoice(brandDefaults[value]||'')}
  async function write(){
    if(!brief.trim()){onNotice?.('Add a brief so Forge can write with purpose.');return}
    setBusy(true);setResult('')
    try{
      const prompt=`Create ${variant.toLowerCase()} for the following assignment. Deliver finished, publish-ready copy, not advice about how to write it. If multiple options are requested, label them and identify the strongest. Keep claims strictly within the supplied evidence. Do not invent customer results, statistics, testimonials, credentials, scarcity or guarantees. Adapt structure and length to the selected platform.\n\nBRAND: ${brand}\nBRAND VOICE: ${voice}\nFORMAT: ${format}\nTONE: ${tone}\nAUDIENCE: ${audience||'Infer cautiously from the brief'}\nOBJECTIVE: ${goal}\nOFFER / PRODUCT: ${offer}\nVERIFIED PROOF: ${proof||'No proof supplied; make no factual performance claims'}\nCALL TO ACTION: ${cta||'Suggest a natural, low-pressure CTA'}\nBRIEF: ${brief}\n\nBefore finalising, silently check clarity, originality, rhythm, specificity, readability, platform fit, grammar and factual accuracy. Avoid clichés, empty hype and robotic phrasing.`
      const response=await forgeApi('/api/chat',{method:'POST',body:JSON.stringify({provider:'auto',messages:[
        {role:'system',content:'You are NEXORA FORGE Copy Chief: an elite professional copywriter, creative director, editor and conversion strategist. Write with human judgement, precision and originality. Preserve each brand voice separately. Use Nigerian English conventions when appropriate, but do not force slang. Never fabricate evidence. Return clean copy with useful headings only.'},
        {role:'user',content:prompt}
      ]})})
      setResult(response.text||'No copy returned.')
      onNotice?.('Draft created with '+response.provider+'. Nothing has been published or sent.')
    }catch(error){onNotice?.(error.message)}
    finally{setBusy(false)}
  }
  async function copyResult(){
    try{await navigator.clipboard.writeText(result);onNotice?.('Copy copied to clipboard.')}
    catch{onNotice?.('Clipboard access is unavailable. Select and copy the draft manually.')}
  }
  return <div className="copy-studio">
    <div className="page-heading"><span className="eyebrow"><PenTool size={13}/> PROFESSIONAL COPYWRITING STUDIO</span><h1>Words with<br/><span>purpose and power.</span></h1><p>A professional copy desk for your brands, books, campaigns and customer communication. Drafts stay yours until you approve them.</p></div>
    <div className="copy-role-grid">{[['01','Copy chief','Strategy, audience and creative direction'],['02','Brand voice editor','Distinct voices for each business and book'],['03','Conversion editor','Clarity, persuasion, proof and action']].map(x=><div className="panel copy-role" key={x[0]}><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span></div>)}</div>
    <div className="panel copy-brief">
      <div className="panel-top"><div><span className="eyebrow">THE CREATIVE BRIEF</span><h2>What are we writing today?</h2></div><Sparkles size={18}/></div>
      <div className="copy-form-grid">
        <label>Brand / voice<select value={brand} onChange={e=>changeBrand(e.target.value)}>{Object.keys(brandDefaults).map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Content format<select value={format} onChange={e=>setFormat(e.target.value)}>{formats.map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Tone and style<input value={tone} onChange={e=>setTone(e.target.value)} placeholder="e.g. Warm, persuasive, understated"/></label>
        <label>Audience<input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="Who should this reach?"/></label>
        <label>Primary objective<input value={goal} onChange={e=>setGoal(e.target.value)} placeholder="What should the writing achieve?"/></label>
        <label>Offer / product<input value={offer} onChange={e=>setOffer(e.target.value)} placeholder="What are you communicating?"/></label>
        <label className="wide">Brand voice guide<textarea rows={3} value={voice} onChange={e=>setVoice(e.target.value)} placeholder="Describe how this brand sounds, words it uses and what it avoids."/></label>
        <label className="wide">Creative brief<textarea rows={5} value={brief} onChange={e=>setBrief(e.target.value)} placeholder="Explain the idea, context, key message, required details and any constraints. Include the actual facts Forge may use."/></label>
        <label>Verified proof / facts<input value={proof} onChange={e=>setProof(e.target.value)} placeholder="Real evidence only; optional"/></label>
        <label>Call to action<input value={cta} onChange={e=>setCta(e.target.value)} placeholder="What should the reader do?"/></label>
        <label className="wide">Output style<select value={variant} onChange={e=>setVariant(e.target.value)}><option>One polished final draft</option><option>Three distinct creative directions</option><option>Short, medium and long versions</option><option>Draft plus a critical editor's review</option></select></label>
      </div>
      <button className="send-btn" disabled={busy||!brief.trim()} onClick={write}>{busy?'Writing and editing…':'Create professional copy'} <Sparkles size={14}/></button>
      <p className="source-disclaimer">Forge will not invent testimonials, sales figures, customer outcomes or claims. Use only facts you provide or explicitly verified research.</p>
    </div>
    {result&&<div className="panel copy-result"><div className="panel-top"><div><span className="eyebrow">COPY DESK · DRAFT</span><h2>Your finished draft</h2></div><span className="connection-state">{wordCount.toLocaleString()} words</span></div><pre>{result}</pre><div className="copy-result-actions"><button className="writer-tool-btn" onClick={copyResult}><Copy size={14}/> Copy draft</button><button className="writer-tool-btn" onClick={()=>setResult('')}><RefreshCw size={14}/> Clear draft</button></div></div>}
    <div className="panel copy-standards"><div className="panel-top"><div><span className="eyebrow">COPY CHIEF STANDARD</span><h2>Every draft gets reviewed for</h2></div><Check size={18}/></div><div className="copy-standard-list">{['A clear reader and business objective','A distinct, consistent brand voice','Specific language rather than generic AI phrasing','Accurate claims and verifiable proof','Platform-appropriate length and structure','A natural call to action without pressure'].map(x=><span key={x}><Check size={13}/>{x}</span>)}</div></div>
  </div>
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, ChevronDown, Download, FilePlus2, Focus, Heading1, MessageSquareText, MoreHorizontal, PanelRight, Save, Sparkles, Type, WandSparkles } from 'lucide-react'

const starter = '# Untitled manuscript\n\nBegin with a sentence. Your manuscript belongs to you. Forge will never silently rewrite it.\n'

export default function WriterStudio({ forgeApi, onNotice }) {
  const [title, setTitle] = useState('Untitled manuscript')
  const [text, setText] = useState(starter)
  const [typewriter, setTypewriter] = useState(true)
  const [focus, setFocus] = useState(false)
  const [font, setFont] = useState('serif')
  const [fontSize, setFontSize] = useState(19)
  const [showAssistant, setShowAssistant] = useState(false)
  const [instruction, setInstruction] = useState('')
  const [suggestion, setSuggestion] = useState('')
  const [busy, setBusy] = useState(false)
  const [savedAt, setSavedAt] = useState('')
  const editorRef = useRef(null)
  const key = 'nexora-forge-writer-draft-v1'

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved) {
        const parsed = JSON.parse(saved)
        setTitle(parsed.title || 'Untitled manuscript')
        setText(parsed.text || starter)
      }
    } catch {}
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(key, JSON.stringify({ title, text, updatedAt: new Date().toISOString() }))
        setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
      } catch { setSavedAt('Local storage unavailable') }
    }, 500)
    return () => clearTimeout(timer)
  }, [title, text])

  const words = useMemo(() => (text.trim().match(/\S+/g) || []).length, [text])
  const chars = text.length
  const paragraphs = useMemo(() => text.split(/\n\s*\n/).filter(x => x.trim()).length, [text])

  function exportText(format = 'txt') {
    const body = format === 'md' ? text : text
    const blob = new Blob([body], { type: format === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = (title.trim() || 'manuscript').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() + '.' + format
    a.click()
    URL.revokeObjectURL(url)
  }

  function keepCursorInFocusLine(e) {
    if (!typewriter || !editorRef.current) return
    const el = editorRef.current
    const before = el.value.slice(0, el.selectionStart)
    const line = before.split('\n').length - 1
    const lineHeight = fontSize * 1.85
    el.scrollTop = Math.max(0, line * lineHeight - el.clientHeight * 0.43)
  }

  async function askWriter() {
    if (!instruction.trim()) return
    setBusy(true)
    try {
      const result = await forgeApi('/api/chat', { method: 'POST', body: JSON.stringify({
        provider: 'auto',
        messages: [
          { role: 'system', content: 'You are Forge Writer, a thoughtful professional author and editor. Preserve the writer’s voice. Do not use generic filler. Follow the requested editorial operation exactly. Never rewrite or invent manuscript facts unless asked. Return only the requested draft or concise editorial feedback.' },
          { role: 'user', content: 'MANUSCRIPT CONTEXT (selected current draft):\n' + text.slice(0, 14000) + '\n\nAUTHOR REQUEST:\n' + instruction }
        ]
      }) })
      setSuggestion(result.text || 'No suggestion returned.')
      onNotice?.('Writer suggestion received from ' + result.provider + '. Your manuscript has not been changed.')
    } catch (error) { onNotice?.(error.message) }
    finally { setBusy(false) }
  }

  function applySuggestion() {
    if (!suggestion) return
    const el = editorRef.current
    const start = el?.selectionStart ?? text.length
    const end = el?.selectionEnd ?? text.length
    const next = text.slice(0, start) + suggestion + text.slice(end)
    setText(next)
    setSuggestion('')
    requestAnimationFrame(() => {
      if (!el) return
      el.focus()
      el.setSelectionRange(start + suggestion.length, start + suggestion.length)
    })
  }

  return <div className={'writer-studio ' + (focus ? 'writer-focus' : '')}>
    <div className="writer-toolbar">
      <div className="writer-breadcrumb"><BookOpen size={15}/> WRITER STUDIO <span>/</span> MANUSCRIPT</div>
      <div className="writer-toolbar-actions">
        <span className="writer-save"><Save size={13}/> {savedAt ? 'Saved ' + savedAt : 'Saving locally…'}</span>
        <button className="writer-tool-btn" onClick={() => exportText('md')}><Download size={14}/> Export .md</button>
        <button className="writer-tool-btn" onClick={() => exportText('txt')}><Download size={14}/> Export .txt</button>
        <button className="writer-tool-btn" onClick={() => setFocus(!focus)}><Focus size={14}/>{focus ? 'Exit focus' : 'Focus mode'}</button>
      </div>
    </div>
    <div className="writer-layout">
      {!focus && <aside className="writer-outline">
        <div className="writer-outline-head"><span>MANUSCRIPT</span><button title="New document" onClick={() => { if (confirm('Start a new manuscript? Export or copy your current draft first.')) { setTitle('Untitled manuscript'); setText(starter) } }}><FilePlus2 size={15}/></button></div>
        <div className="writer-book"><div className="writer-book-icon"><BookOpen size={17}/></div><div><b>{title || 'Untitled manuscript'}</b><small>Working draft</small></div></div>
        <div className="writer-outline-label">DOCUMENT</div>
        <div className="writer-outline-item active"><span className="writer-dot"/> Manuscript</div>
        <div className="writer-outline-label">TOOLS</div>
        <button className="writer-outline-action" onClick={() => setShowAssistant(!showAssistant)}><WandSparkles size={14}/> Writing assistant</button>
        <button className="writer-outline-action" onClick={() => setTypewriter(!typewriter)}><Type size={14}/> Typewriter mode <span>{typewriter ? 'On' : 'Off'}</span></button>
        <div className="writer-outline-foot">Your work is saved in this browser on this device. Cloud sync is not connected yet.</div>
      </aside>}
      <section className="writer-main">
        <div className="writer-document-head">
          <input className="writer-title-input" value={title} onChange={e => setTitle(e.target.value)} aria-label="Manuscript title"/>
          <div className="writer-format-tools">
            <select value={font} onChange={e => setFont(e.target.value)} aria-label="Editor font"><option value="serif">Literary serif</option><option value="mono">Typewriter</option><option value="sans">Sans serif</option></select>
            <button onClick={() => setFontSize(v => Math.max(14, v - 1))}>A−</button><span>{fontSize}px</span><button onClick={() => setFontSize(v => Math.min(30, v + 1))}>A+</button>
            <button onClick={() => setShowAssistant(!showAssistant)} title="Writing assistant"><MessageSquareText size={15}/></button>
          </div>
        </div>
        <textarea ref={editorRef} className={'writer-editor font-' + font + (typewriter ? ' typewriter' : '')} value={text} onChange={e => setText(e.target.value)} onKeyUp={keepCursorInFocusLine} onClick={keepCursorInFocusLine} spellCheck={false} style={{ fontSize: fontSize + 'px' }} aria-label="Manuscript editor" />
        <div className="writer-statusbar"><span>{words.toLocaleString()} words</span><span>{chars.toLocaleString()} characters</span><span>{paragraphs} paragraphs</span><span>Plain text · exact input</span></div>
      </section>
      {showAssistant && !focus && <aside className="writer-assistant">
        <div className="writer-assistant-head"><div><Sparkles size={15}/> FORGE EDITOR</div><button onClick={() => setShowAssistant(false)}><MoreHorizontal size={16}/></button></div>
        <p className="writer-assistant-copy">An author’s room, not an auto-rewriter. Ask for a critique, line edit, continuation or structural review. Your draft stays untouched until you accept a suggestion.</p>
        <label>What should Forge do?</label>
        <textarea value={instruction} onChange={e => setInstruction(e.target.value)} placeholder="e.g. Review this scene for pacing and emotional tension. Preserve my voice." rows={5}/>
        <button className="writer-ask-btn" disabled={busy || !instruction.trim()} onClick={askWriter}>{busy ? 'Thinking…' : 'Ask Forge Writer'} <Sparkles size={14}/></button>
        {suggestion && <div className="writer-suggestion"><div className="writer-suggestion-label">SUGGESTION · NOT APPLIED</div><pre>{suggestion}</pre><div className="writer-suggestion-actions"><button onClick={() => setSuggestion('')}>Dismiss</button><button onClick={applySuggestion}>Insert at cursor</button></div></div>}
      </aside>}
    </div>
  </div>
}

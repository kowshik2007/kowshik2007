import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BrainCircuit, Calculator, ShieldCheck, Radio, GraduationCap, BriefcaseBusiness, Search, Moon, Sun, Bell, Menu, Plus, Trash2, CheckCircle2, Copy, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'

const modules = [
  ['AI', 'ALL IN AI', BrainCircuit, 'cyan'],
  ['SMART', 'ALL IN SMART', Calculator, 'violet'],
  ['SECURITY', 'ALL IN SECURITY', ShieldCheck, 'blue'],
  ['CONNECT', 'ALL IN CONNECT', Radio, 'pink'],
  ['LEARN', 'ALL IN LEARN', GraduationCap, 'emerald'],
  ['BUSINESS', 'ALL IN BUSINESS', BriefcaseBusiness, 'amber']
]

function PasswordTool() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(18)
  const generate = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*'
    const values = crypto.getRandomValues(new Uint32Array(length))
    setPassword(Array.from(values, value => chars[value % chars.length]).join(''))
  }
  const score = [password.length >= 12, /[A-Z]/.test(password), /[a-z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length
  return <div className="tool-panel">
    <h3>Password studio</h3><p>Generate and evaluate strong credentials locally.</p>
    <div className="password-output"><input value={password} readOnly placeholder="Generated password" /><button onClick={() => password && navigator.clipboard.writeText(password)}><Copy size={16} /></button></div>
    <label>Length <b>{length}</b><input className="range" type="range" min="10" max="32" value={length} onChange={e => setLength(Number(e.target.value))} /></label>
    <div className="strength"><span style={{ width: `${score * 20}%` }} /></div>
    <button className="button small" onClick={generate}>Generate secure password</button>
  </div>
}

function SmartTools() {
  const [a, setA] = useState('120')
  const [b, setB] = useState('7')
  const [km, setKm] = useState('10')
  const operation = (op) => {
    const x = Number(a), y = Number(b)
    if (!Number.isFinite(x) || !Number.isFinite(y)) return 'Invalid'
    return op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : y ? x / y : 'Cannot divide by zero'
  }
  return <div className="tool-grid">
    <div className="tool-panel"><h3>Smart calculator</h3><div className="inline-fields"><input type="number" value={a} onChange={e => setA(e.target.value)} /><input type="number" value={b} onChange={e => setB(e.target.value)} /></div>
      <div className="calc-results">{['+', '-', '*', '/'].map(op => <span key={op}><b>{op}</b> {operation(op)}</span>)}</div>
    </div>
    <div className="tool-panel"><h3>Unit converter</h3><p>{km} km = <b>{(Number(km) * 0.621371).toFixed(2)} mi</b></p><input type="number" value={km} onChange={e => setKm(e.target.value)} /><span className="muted">Kilometers to miles</span></div>
  </div>
}

function Notes() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState('')
  useEffect(() => { api.get('/notes').then(({ data }) => setNotes(data.notes)).catch(() => {}) }, [])
  const add = async () => {
    if (!text.trim()) return
    const { data } = await api.post('/notes', { text })
    setNotes([data.note, ...notes]); setText('')
  }
  const remove = async (id) => { await api.delete(`/notes/${id}`); setNotes(notes.filter(note => note._id !== id)) }
  return <div className="tool-panel notes-panel"><h3>Quick notes</h3>
    <div className="add-note"><input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} placeholder="Capture a thought..." /><button onClick={add}><Plus /></button></div>
    <div className="note-list">{notes.map(note => <div className="note" key={note._id}><span>{note.text}</span><button onClick={() => remove(note._id)}><Trash2 size={15} /></button></div>)}</div>
  </div>
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [active, setActive] = useState('SMART')
  const [dark, setDark] = useState(true)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState('')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const signOut = async () => { await logout(); navigate('/') }

  return (
    <main className="app-shell">
      <aside className={menu ? 'sidebar open' : 'sidebar'}>
        <button className="brand dashboard-brand" onClick={() => setActive('SMART')}><span className="brand-mark">A</span><span>ALL IN</span></button>
        <div className="side-label">ECOSYSTEM</div>
        {modules.map(([id, label, Icon]) => <button key={id} className={active === id ? 'side-item active' : 'side-item'} onClick={() => { setActive(id); setMenu(false) }}><Icon size={18} /><span>{label.replace('ALL IN ', '')}</span>{active === id && <i />}</button>)}
        <button className="side-item profile-item" onClick={() => setActive('PROFILE')}><span className="avatar">{user?.name?.charAt(0) || 'U'}</span><span>{user?.name || 'Profile'}</span></button>
      </aside>
      <section className="workspace">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenu(v => !v)}><Menu /></button>
          <div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ALL IN" /><kbd>⌘ K</kbd></div>
          <div className="top-actions"><button onClick={() => setDark(v => !v)}>{dark ? <Sun /> : <Moon />}</button><button><Bell /><i /></button><button className="avatar" onClick={() => setActive('PROFILE')}>{user?.name?.charAt(0) || 'U'}</button></div>
        </header>
        <div className="dashboard-content">
          <div className="welcome-row"><div><div className="eyebrow"><span /> LIVE WORKSPACE</div><h1>{active === 'PROFILE' ? 'Your profile' : `Good to see you, ${user?.name?.split(' ')[0] || 'Explorer'}.`}</h1></div><button className="button small" onClick={() => setActive('SMART')}>Open tools <ArrowRight size={16} /></button></div>
          {(active === 'SMART' || active === 'SECURITY') && <div className="tool-grid"><SmartTools /><PasswordTool /></div>}
          {(active === 'SMART' || active === 'PROFILE') && <Notes />}
          {active === 'AI' && <AIWorkspace />}
          {active === 'CONNECT' && <EmptyModule title="ALL IN CONNECT" text="Community and messaging are ready for the next phase. Secure account infrastructure is active now." />}
          {active === 'LEARN' && <EmptyModule title="ALL IN LEARN" text="Learning paths, quizzes and progress tracking will use this workspace." />}
          {active === 'BUSINESS' && <EmptyModule title="ALL IN BUSINESS" text="Business planning and project tools will use this workspace." />}
          {active === 'PROFILE' && <div className="tool-panel"><h3>Account</h3><p>{user?.name}</p><p>{user?.email}</p><button className="button ghost" onClick={signOut}>Sign out</button></div>}
        </div>
      </section>
    </main>
  )
}

function AIWorkspace() {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [busy, setBusy] = useState(false)
  const ask = async () => {
    if (!prompt.trim()) return
    setBusy(true); setResponse('')
    try {
      const { data } = await api.post('/ai/chat', { message: prompt })
      setResponse(data.response)
    } catch (err) { setResponse(err.response?.data?.message || 'AI service unavailable.') }
    finally { setBusy(false) }
  }
  return <div className="tool-panel ai-panel"><div className="ai-heading"><BrainCircuit /><div><h3>ALL IN AI</h3><p>Connected assistant workspace</p></div></div><textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Ask about code, learning, planning or a new idea..." /><button className="button small" onClick={ask} disabled={busy}>{busy ? 'Thinking...' : 'Send message'}</button>{response && <div className="ai-response">{response}</div>}</div>
}

function EmptyModule({ title, text }) {
  return <div className="empty-module"><CheckCircle2 /><h2>{title}</h2><p>{text}</p></div>
}

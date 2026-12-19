import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, Calculator, ShieldCheck, Radio, GraduationCap, BriefcaseBusiness } from 'lucide-react'

const modules = [
  { name: 'ALL IN AI', icon: BrainCircuit, text: 'Assist, create and learn with connected intelligence.', color: 'cyan' },
  { name: 'ALL IN SMART', icon: Calculator, text: 'Turn everyday tasks into simple, powerful workflows.', color: 'violet' },
  { name: 'ALL IN SECURITY', icon: ShieldCheck, text: 'Build safer digital habits with practical protection tools.', color: 'blue' },
  { name: 'ALL IN CONNECT', icon: Radio, text: 'A focused space for communities and communication.', color: 'pink' },
  { name: 'ALL IN LEARN', icon: GraduationCap, text: 'Grow skills through courses, quizzes and progress tracking.', color: 'emerald' },
  { name: 'ALL IN BUSINESS', icon: BriefcaseBusiness, text: 'Plan projects and turn ideas into measurable progress.', color: 'amber' }
]

export default function Landing() {
  return (
    <main>
      <nav className="nav-shell">
        <Link className="brand" to="/" aria-label="ALL IN home">
          <span className="brand-mark">A</span><span>ALL IN</span>
        </Link>
        <div className="nav-actions">
          <Link className="text-link" to="/login">Sign in</Link>
          <Link className="button small" to="/register">Get started</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="hero-grid" />
        <div className="eyebrow"><span /> THE UNIFIED TECHNOLOGY ECOSYSTEM</div>
        <h1>ONE ECOSYSTEM.<br /><span>INFINITE POSSIBILITIES.</span></h1>
        <p>Your AI, your tools, your security, your connections.<br />Everything you need, in one place.</p>
        <div className="hero-actions">
          <Link className="button" to="/register">Get started <ArrowRight size={18} /></Link>
          <a className="button ghost" href="#ecosystem">Explore ecosystem</a>
        </div>
      </section>

      <section className="ecosystem" id="ecosystem">
        <div className="section-heading">
          <div><div className="eyebrow"><span /> EXPLORE ALL IN</div><h2>Everything. Everywhere.<br />All in One.</h2></div>
          <p>Six connected worlds. One seamless experience.</p>
        </div>
        <div className="module-grid">
          {modules.map(({ name, icon: Icon, text, color }) => (
            <Link className="module-card" to="/register" key={name}>
              <div className={`module-icon ${color}`}><Icon size={24} /></div>
              <h3>{name}</h3><p>{text}</p>
              <span className="card-arrow"><ArrowRight size={18} /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

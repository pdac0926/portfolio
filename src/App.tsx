import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { Github, Linkedin, Mail, X, User, Code2, FileText, FolderKanban, GraduationCap, Moon, Sun, AppWindow, Diamond, ArrowUpRight } from 'lucide-react'

const EMAIL = 'Dancabilitazan@gmail.com'
const GITHUB = 'https://github.com/pdac0926'
const LINKEDIN = 'https://www.linkedin.com/in/pablo-donmari-cabilitazan-990251188'
const img = (n: string) => `/images/${n}.webp`

const menu = [
  { id: 'home', label: 'Home', Icon: AppWindow }, { id: 'about', label: 'About', Icon: User },
  { id: 'skills', label: 'Skills', Icon: Diamond }, { id: 'resume', label: 'Resume', Icon: FileText },
  { id: 'contact', label: 'Contact', Icon: Mail },
]
const strip = ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'WordPress', 'Elementor', 'WooCommerce', 'ChatGPT', 'Claude AI', 'Canva']
const skills = [
  { t: 'Web Development', s: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'Front-End Development'] },
  { t: 'WordPress & Website Management', s: ['WordPress', 'Elementor', 'WooCommerce', 'Plugin Management', 'Website Customization', 'Website Maintenance'] },
  { t: 'AI & Development Tools', s: ['ChatGPT', 'Claude AI', 'Claude Code', 'AI-Assisted Development'] },
  { t: 'Productivity & Design', s: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Canva'] },
  { t: 'Other Technical Skills', s: ['Website Troubleshooting', 'System Testing', 'Basic SEO', 'Problem Solving'] },
]
const projects = [
  { name: 'Repair Buddy', cat: 'Academic / Capstone Project', sub: 'Web-Based Vehicle Repair and Maintenance Management System', card: 'repair-card', shots: [1, 2, 3, 4, 5].map(i => `repair-${i}`),
    desc: 'Repair Buddy is a capstone project developed at the University of the Cordilleras in 2025. It is a web-based system designed to streamline vehicle repair and maintenance management. It includes appointment scheduling, repair record management, and centralized database management to help organize vehicle service operations.',
    points: ['Led the design and development of a platform to monitor vehicle maintenance schedules, repair records, and service history.', 'Created a centralized database to organize vehicle information, maintenance logs, and repair documentation.', 'Applied requirements analysis, system design, testing, and quality assurance to deliver a functional, user-friendly application.'],
    tags: ['PHP', 'Laravel', 'MySQL', 'HTML', 'CSS'], url: '' },
  { name: 'TechFix', cat: 'WordPress / E-commerce Project', sub: 'Automotive Products and Services Platform', card: 'techfix-card', shots: ['techfix-1'],
    desc: 'TechFix is a WordPress-based website and e-commerce platform focused on automotive products and services. Built using WordPress, Elementor, and WooCommerce, it provides a structured platform for showcasing automotive products and services with a user-friendly browsing experience.',
    points: ['Developed and customized a responsive WordPress website focused on showcasing automotive products and services.', 'Built e-commerce functionality with WooCommerce, including product listings, shopping features, and customer-oriented navigation.', 'Designed user-friendly interfaces with Elementor, using responsive layouts for desktop and mobile.'],
    tags: ['WordPress', 'Elementor', 'WooCommerce'], url: '' },
  { name: 'LearnMath', cat: 'Educational Web Application', sub: 'Web-Based Mathematics Learning Platform', card: 'learnmath-card', shots: [1, 2, 3, 4, 5].map(i => `learnmath-${i}`),
    desc: 'LearnMath is a web-based mathematics learning platform designed to provide an accessible online learning experience. The project focuses on presenting educational mathematics content through a user-friendly website interface.',
    points: ['Developed a responsive learning platform with lessons, exercises, and educational resources for students.', 'Designed user-friendly interfaces for accessibility and engagement across desktop and mobile devices.'],
    tags: ['Claude Code AI', 'Netlify', 'Supabase'], url: 'https://lecille-math.netlify.app' },
]
type P = (typeof projects)[number]
const rv = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] } }
const skillInfo: Record<string, string> = {
  HTML5: 'The standard language used to build the structure of web pages.', CSS3: 'Used to style web pages: colors, fonts, spacing and layout.',
  JavaScript: 'Adds interactive features to websites, like menus and forms.', Bootstrap: 'A ready-made set of styles and components for building responsive pages faster.',
  PHP: 'A server-side language for building dynamic websites. Used in my MIS internship ticketing system.', MySQL: 'A database system for storing and organizing website data.',
  'Front-End Development': 'Building the parts of a website that visitors see and use.', WordPress: 'A website platform I use to build and manage sites, such as TechFix.',
  Elementor: 'A drag-and-drop page builder for WordPress, used to design the TechFix pages.', WooCommerce: 'The WordPress online store plugin, used for TechFix product listings and shopping features.',
  'Plugin Management': 'Choosing, installing and updating WordPress plugins safely.', 'Website Customization': 'Changing the look and features of a website to fit a goal.',
  'Website Maintenance': 'Keeping a website updated, secure and working well.', ChatGPT: 'An AI assistant I use for learning, writing and solving problems.',
  'Claude AI': 'An AI assistant I use for learning, writing and solving problems.', 'Claude Code': 'An AI coding tool I use to help with development tasks.',
  'AI-Assisted Development': 'Using AI tools to help plan, write and check code.', 'Microsoft Word': 'Creating and formatting documents.',
  'Microsoft Excel': 'Organizing data and working with spreadsheets.', 'Microsoft PowerPoint': 'Creating presentations and slides.', Canva: 'Designing simple graphics and visual content.',
  'Website Troubleshooting': 'Finding and fixing problems on a website.', 'System Testing': 'Checking that a system works correctly before it is used.',
  'Basic SEO': 'Basic steps that help a website show up in search results.', 'Problem Solving': 'Breaking a problem into steps and finding a working solution.',
}
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const info: Record<string, string> = Object.fromEntries(Object.entries(skillInfo).map(([k, v]) => [norm(k), v]))
info.html = info.html5; info.css = info.css3
const TipCtx = createContext<(el: HTMLElement, text: string) => void>(() => {})
const Pills = ({ items, plain }: { items: string[]; plain?: boolean }) => {
  const show = useContext(TipCtx)
  return <>{items.map(i => { const d = info[norm(i)]; return d && !plain
    ? <button type="button" key={i} className="pill tip" onClick={e => { e.stopPropagation(); show(e.currentTarget, d) }}>{i}</button>
    : <span key={i} className="pill">{i}</span> })}</>
}

export default function App() {
  const [open, setOpen] = useState<P | null>(null)
  const [active, setActive] = useState('home')
  const [tip, setTip] = useState<{ t: string; k: HTMLElement; x: number; y: number } | null>(null)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => { try { return localStorage.getItem('gfTheme') === 'light' ? 'light' : 'dark' } catch { return 'dark' } })
  const [prog, setProg] = useState(0)
  const [navOn, setNavOn] = useState(false)
  const showTip = useCallback((el: HTMLElement, t: string) => {
    const r = el.getBoundingClientRect()
    setTip(p => (p && p.k === el ? null : { t, k: el, x: Math.max(8, Math.min(r.left, window.innerWidth - 270)), y: r.bottom + 8 }))
  }, [])
  useEffect(() => {
    const mv = (e: PointerEvent) => { const r = document.documentElement.style; r.setProperty('--mx', e.clientX + 'px'); r.setProperty('--my', e.clientY + 'px') }
    window.addEventListener('pointermove', mv); return () => window.removeEventListener('pointermove', mv)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('gfTheme', theme) } catch { /* ignore */ }
  }, [theme])
  useEffect(() => {
    const hide = () => setTip(null)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && hide()
    const scroll = () => {
      const m = document.documentElement.scrollHeight - window.innerHeight
      setProg(m > 0 ? Math.min(1, window.scrollY / m) : 0); setNavOn(window.scrollY > 260); hide()
    }
    window.addEventListener('scroll', scroll, { passive: true }); window.addEventListener('resize', hide)
    window.addEventListener('click', hide); window.addEventListener('keydown', key)
    return () => { window.removeEventListener('scroll', scroll); window.removeEventListener('resize', hide); window.removeEventListener('click', hide); window.removeEventListener('keydown', key) }
  }, [])
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    [...menu.map(m => m.id), 'projects'].forEach(id => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.body.style.overflow = open ? 'hidden' : ''
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <MotionConfig reducedMotion="user"><TipCtx.Provider value={showTip}>
      <div className="spot" aria-hidden="true" /><div className="grain" aria-hidden="true" />
      <div id="scroll-progress" style={{ transform: `scaleX(${prog})` }} />
      <nav className={`m-nav ${navOn ? 'on' : ''}`} aria-label="Sections">
        {[...menu, { id: 'projects', label: 'Projects' }].map(m => <a key={m.id} href={`#${m.id}`} className={active === m.id ? 'active' : ''}>{m.label}</a>)}
      </nav>
      <button id="gf-theme" onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))} aria-label="Switch between dark and light theme">
        {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
      {tip && <div className="skill-tip" role="status" style={{ left: tip.x, top: tip.y }}>{tip.t}</div>}
      <aside className="sidebar">
        <img src="/images/badge.png" alt="Pablo Donmari Cabilitazan" />
        <h1>Pablo Donmari Cabilitazan</h1>
        <div className="social">
          <a href={GITHUB} aria-label="GitHub"><Github size={22} /></a>
          <a href={LINKEDIN} aria-label="LinkedIn"><Linkedin size={22} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={22} /></a>
        </div>
        <hr />
        <nav className="menu" aria-label="Main">
          {menu.map(({ id, label, Icon }) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}><Icon size={18} />{label}</a>)}
        </nav>
      </aside>

      <main>
        <motion.section {...rv} id="home" className="sec first hero">
          <p className="chip"><i />Open to entry-level web developer roles</p>
          <h1>Building digital experiences through <em>web development.</em></h1>
          <h2>Web Design &amp; Development.</h2>
          <div className="btns"><a className="btn solid" href="#projects">View My Projects</a><a className="btn ghost" href="#contact">Get In Touch</a></div>
          <div className="strip">
            <div><small>NOW LEARNING</small><b>Skills I'm Building</b></div>
            <div className="marquee" aria-hidden="true"><div className="track">{[...strip, ...strip].map((s, i) => <span key={i}>{s}</span>)}</div></div>
          </div>
          <div className="bento">
            <div className="card wide">
              <div className="head"><div className="ico"><FolderKanban size={20} /></div><h3>PROJECTS</h3></div>
              <p>Websites I’m building as I learn.</p>
              {projects.map(p => <div className="row" key={p.name}><b>{p.name}</b><span>{p.cat.replace('WordPress / E-commerce Project', 'E-commerce Personal Project')}</span></div>)}
            </div>
            <div className="card">
              <div className="head"><div className="ico"><User size={20} /></div><h3>ABOUT</h3></div>
              <p>Who I am and how I'm learning.</p>
              <p>I'm interested in creating websites that combine clean design, functionality, and a positive user experience.</p>
            </div>
            <div className="card">
              <div className="head"><div className="ico"><Code2 size={20} /></div><h3>SKILLS</h3></div>
              <p>What I'm building with.</p>
              <div><Pills items={['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'Claude AI', 'ChatGPT', 'WordPress']} /></div>
            </div>
            <div className="card">
              <div className="head"><div className="ico"><GraduationCap size={20} /></div><h3>EDUCATION</h3></div>
              <p><b>Bachelor of Science in Information Technology</b></p><p>University of the Cordilleras</p><p>2025</p>
            </div>
            <div className="card">
              <div className="head"><div className="ico"><FileText size={20} /></div><h3>RESUME</h3></div>
              <p>My CV for employers.</p><a className="link" href="#resume">View resume</a>
            </div>
            <div className="card wide">
              <div className="head"><div className="ico"><Mail size={20} /></div><h3>CONTACT</h3></div>
              <p>Hiring or want to connect? Send me a message.</p><p><b>{EMAIL}</b></p>
            </div>
          </div>
        </motion.section>

        <motion.section {...rv} id="about" className="sec about">
          <h2 data-n="01">Getting to Know Me</h2>
          <div>
            <p>I'm Pablo Donmari Cabilitazan, a web developer from the Philippines with a strong interest in building practical, well-designed websites.</p>
            <p>I enjoy turning ideas into functional websites with clean layouts, modern design, and a good user experience. I have hands-on experience with WordPress, Elementor, HTML, and CSS, and I'm always looking for ways to improve my skills and explore new tools and technologies.</p>
            <p>I approach every project as an opportunity to learn, solve problems, and deliver quality results. I'm looking forward to working with others, gaining more real-world experience, and continuing to grow as a web developer.</p>
            <a className="btn solid" href="#resume">View Resume</a>
          </div>
        </motion.section>

        <motion.section {...rv} id="skills" className="sec skills">
          <h2 className="title" data-n="02">My Skills &amp; Technologies</h2>
          {skills.map(g => <div className="card" key={g.t}><h3>{g.t}</h3><div><Pills items={g.s} /></div></div>)}
        </motion.section>

        <motion.section {...rv} id="projects" className="sec projects">
          <h2 className="title" data-n="03">Selected Projects</h2>
          {projects.map(p => (
            <article className="pcard" key={p.name}>
              <div className="pimg"><img src={img(p.card)} alt={`${p.name} screenshot`} loading="lazy" /></div>
              <div className="pbody">
                <p className="cat">{p.cat}</p><h3>{p.name}</h3><p>{p.sub}</p>
                <div><Pills items={p.tags} /></div>
                <button className="btn solid" onClick={() => setOpen(p)}>View details <ArrowUpRight size={16} /></button>
              </div>
            </article>
          ))}
        </motion.section>

        <motion.section {...rv} id="resume" className="sec">
          <h2 className="title" data-n="04">Curriculum Vitae</h2>
          <div className="resume">
            <div><p className="name">Pablo Donmari Cabilitazan</p><p><b>Web Developer</b></p><p>La Union, Philippines · {EMAIL} · github.com/pdac0926</p></div>
            <hr /><h3>PROFESSIONAL SUMMARY</h3>
            <p>Information Technology graduate with practical experience in website development, WordPress management, and database management, seeking an entry-level opportunity in web development.</p>
            <hr /><h3>TECHNICAL SKILLS</h3>
            {skills.map(g => <p key={g.t}><b>{g.t}:</b> {g.s.join(', ')}</p>)}
            <hr /><h3>EXPERIENCE</h3>
            <div><p><b>Intern, MIS Department</b> · May 2022 - August 2022</p><p>University of the Cordilleras, Baguio City</p>
              <ul><li>Assisted in developing and maintaining a web-based ticketing system using PHP, MySQL, HTML, CSS, and JavaScript.</li>
                <li>Organized and managed system information to support efficient tracking and resolution of student concerns.</li>
                <li>Conducted system testing, troubleshooting, and debugging to maintain website functionality and reliability.</li>
                <li>Coordinated with team members and stakeholders to understand requirements and implement solutions.</li></ul></div>
            <hr /><h3>PROJECTS</h3>
            {projects.map(p => <p key={p.name}><b>{p.name}</b> · {p.cat}</p>)}
            <hr /><h3>EDUCATION</h3>
            <div><p><b>Bachelor of Science in Information Technology</b></p><p>University of the Cordilleras, Baguio City, Benguet · 2025</p></div>
          </div>
        </motion.section>

        <motion.section {...rv} id="contact" className="sec contact">
          <div>
            <h2 data-n="05">Let's Connect</h2>
            <p>I'm currently looking for opportunities to grow, learn, and begin my professional journey in web development. If you're hiring, have an opportunity, or would simply like to connect, I'd love to hear from you.</p>
            <a className="clink" href={GITHUB}><Github size={20} />github.com/pdac0926</a>
            <a className="clink" href={LINKEDIN}><Linkedin size={20} />linkedin.com/in/pablo-donmari-cabilitazan-990251188</a>
            <a className="clink" href={`mailto:${EMAIL}`}><Mail size={20} />{EMAIL.toLowerCase()}</a>
          </div>
          <form className="form" action={`https://formsubmit.co/${EMAIL}`} method="POST">
            <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
            <input type="hidden" name="_captcha" value="false" />
            <input className="hp" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="f two">
              <div><label htmlFor="fn">First name *</label><input id="fn" name="first_name" required /></div>
              <div><label htmlFor="ln">Last name *</label><input id="ln" name="last_name" required /></div>
            </div>
            <div className="f"><label htmlFor="em">Email *</label><input id="em" type="email" name="email" required /></div>
            <div className="f"><label htmlFor="sb">Subject *</label><input id="sb" name="subject" required /></div>
            <div className="f"><label htmlFor="ms">Message *</label><textarea id="ms" name="message" required /></div>
            <button type="submit">Send message</button>
          </form>
        </motion.section>
      </main>
      <footer>© {new Date().getFullYear()} Pablo Donmari Cabilitazan</footer>

      <AnimatePresence>
        {open && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div className="modal" role="dialog" aria-modal="true" aria-label={open.name} onClick={e => e.stopPropagation()}
              initial={{ y: 16, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 16, scale: 0.97 }}>
              <button className="close" onClick={() => setOpen(null)} aria-label="Close"><X size={22} /></button>
              <div className="scroll">
                {open.shots.map(s => <img key={s} src={img(s)} alt={`${open.name} screenshot`} />)}
                <div className="pop">
                  <p className="cat">{open.cat}</p><h2>{open.name}</h2><p className="sub">{open.sub}</p>
                  <p>{open.desc}</p><ul>{open.points.map(x => <li key={x}>{x}</li>)}</ul>
                  <div className="tags"><Pills items={open.tags} plain /></div>
                  {open.url && <a className="btn solid" style={{ marginTop: 20 }} href={open.url} target="_blank" rel="noreferrer">Visit Website</a>}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TipCtx.Provider></MotionConfig>
  )
}

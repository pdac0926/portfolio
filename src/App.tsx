import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, X, Home, User, Code2, FileText, FolderKanban, GraduationCap } from 'lucide-react'

const EMAIL = 'Dancabilitazan@gmail.com'
const GITHUB = 'https://github.com/pdac0926'
const LINKEDIN = 'https://www.linkedin.com/in/pablo-donmari-cabilitazan-990251188'
const img = (n: string) => `/images/${n}.webp`

const menu = [
  { id: 'home', label: 'Home', Icon: Home }, { id: 'about', label: 'About', Icon: User },
  { id: 'skills', label: 'Skills', Icon: Code2 }, { id: 'resume', label: 'Resume', Icon: FileText },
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
const Pills = ({ items }: { items: string[] }) => <>{items.map(i => <span key={i} className="pill">{i}</span>)}</>

export default function App() {
  const [open, setOpen] = useState<P | null>(null)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -55% 0px' })
    menu.forEach(m => { const el = document.getElementById(m.id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.body.style.overflow = open ? 'hidden' : ''
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <>
      <aside className="sidebar">
        <img src="/images/badge.png" alt="Pablo Donmari Cabilitazan" />
        <h1>Pablo Donmari Cabilitazan</h1>
        <div className="social">
          <a href={GITHUB} aria-label="GitHub"><Github size={18} /></a>
          <a href={LINKEDIN} aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={18} /></a>
        </div>
        <hr />
        <nav className="menu" aria-label="Main">
          {menu.map(({ id, label, Icon }) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}><Icon size={18} />{label}</a>)}
        </nav>
      </aside>

      <main>
        <section id="home" className="sec first hero">
          <h1>Building Digital Experiences Through Web Development.</h1>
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
        </section>

        <section id="about" className="sec about">
          <h2>Getting to Know Me</h2>
          <div>
            <p>I'm Pablo Donmari Cabilitazan, a web developer from the Philippines with a strong interest in building practical, well-designed websites.</p>
            <p>I enjoy turning ideas into functional websites with clean layouts, modern design, and a good user experience. I have hands-on experience with WordPress, Elementor, HTML, and CSS, and I'm always looking for ways to improve my skills and explore new tools and technologies.</p>
            <p>I approach every project as an opportunity to learn, solve problems, and deliver quality results. I'm looking forward to working with others, gaining more real-world experience, and continuing to grow as a web developer.</p>
            <a className="btn solid" href="#resume">View Resume</a>
          </div>
        </section>

        <section id="skills" className="sec skills">
          <h2 className="title">My Skills &amp; Technologies</h2>
          {skills.map(g => <div className="card" key={g.t}><h3>{g.t}</h3><div><Pills items={g.s} /></div></div>)}
        </section>

        <section id="projects" className="sec projects">
          <h2 className="title">Selected Projects</h2>
          {projects.map(p => (
            <article className="pcard" key={p.name}>
              <img src={img(p.card)} alt={`${p.name} screenshot`} loading="lazy" />
              <div className="pbody">
                <p className="cat">{p.cat}</p><h3>{p.name}</h3><p>{p.sub}</p>
                <div><Pills items={p.tags} /></div>
                <button className="btn solid" onClick={() => setOpen(p)}>View Details</button>
              </div>
            </article>
          ))}
        </section>

        <section id="resume" className="sec">
          <h2 className="title">Curriculum Vitae</h2>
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
        </section>

        <section id="contact" className="sec contact">
          <div>
            <h2>Let's Connect</h2>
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
        </section>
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
                  <div className="tags"><Pills items={open.tags} /></div>
                  {open.url && <a className="btn solid" style={{ marginTop: 20 }} href={open.url} target="_blank" rel="noreferrer">Visit Website</a>}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

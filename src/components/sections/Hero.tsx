import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { personal } from '../../data/portfolio';
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiFileText,
  FiCpu,
  FiBarChart2,
  FiTerminal,
} from 'react-icons/fi';

const socials = [
  { icon: FiGithub, href: personal.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
  { icon: FiFileText, href: personal.resumeUrl, label: 'Resume PDF' },
];
const tech = ['Python', 'LangChain', 'GenAI', 'SQL', 'Power BI', 'React', 'Streamlit', 'Docker', 'Git', 'FastAPI'];

export default function Hero() {
  return (
    <section id="hero" className="hero-reference relative overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-shell relative z-10 mx-auto max-w-7xl px-6">
        <div className="hero-main">
          <div className="hero-copy">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }} className="hero-status"><span /> AVAILABLE FOR COLLABORATIONS</motion.div>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .22 }} className="hero-kicker">AI / ML ENGINEER · DATA ANALYST</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28 }} className="hero-title">Hi, I’m<br /><span>Sankalp Singh</span><i aria-hidden="true">|</i></motion.h1>
            <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .38 }} className="hero-headline">I build <span className="hero-typed"><TypeAnimation sequence={['AI-powered systems', 2100, 'useful data products', 2100, 'automation that scales', 2100]} repeat={Infinity} cursor /></span></motion.h2>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .46 }} className="hero-description">AI/ML Engineer and full-stack Python developer turning complex data into practical products—from local-first AI assistants to analytics experiences that help people make better decisions.</motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .54 }} className="hero-actions">
              <a href="#projects" className="hero-button hero-button-primary">Explore My Work <FiArrowUpRight /></a>
              <a href={personal.resumeUrl} download="Sankalp_Singh_Resume.pdf" className="hero-button hero-button-secondary"><FiDownload /> Download Resume</a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .66 }} className="hero-socials">
              {socials.map(({ icon: Icon, href, label }) => <a key={label} href={href} aria-label={label} title={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Icon size={19} /></a>)}
              <span>{personal.location}</span>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, x: 25, scale: .97 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: .28, duration: .8 }} className="hero-visual">
            <div className="hero-dot-matrix" aria-hidden="true" />
            <div className="portrait-orbit portrait-orbit-a" /><div className="portrait-orbit portrait-orbit-b" />
            <div className="portrait-halo" />
            <div className="portrait-cutout"><img src="/profile-cutout.png" alt="Sankalp Singh" /></div>
            <div className="hero-floating-card role-card"><span className="mini-icon cyan"><FiCpu /></span><span><b>AI / ML</b><small>Engineer</small></span></div>
            <div className="hero-floating-card data-card"><span className="mini-icon violet"><FiBarChart2 /></span><span><b>Data</b><small>Analytics</small></span></div>
            <div className="code-card"><div className="code-card-top"><span><i /><i /><i /></span><small>~/sankalp</small><b>●</b></div><pre><span>const</span> sankalp = {'{'}<br />  role: <em>"AI/ML Developer"</em>,<br />  focus: [<strong>"GenAI"</strong>, <strong>"Data"</strong>],<br />  builds: <em>"useful products"</em>,<br />  location: <strong>"Nagpur, India"</strong><br />{'}'}</pre></div>
            <div className="impact-card"><span><FiTerminal /></span><div><small>BUILDING WITH PURPOSE</small><b>Turning ideas<br />into impact</b></div><i /></div>
            <div className="handwritten-note">curious by<br />default <FiArrowDownRight /></div>
          </motion.div>
        </div>
 
        <div className="hero-tech-block"><p>TECHNOLOGIES I WORK WITH</p><div className="hero-tech-list">{tech.map((item, i) => <div key={item} className="hero-tech-item"><span className={`tech-glyph glyph-${i}`}>{['Py','⌘','✳','∑','▥','⚛','S','▤','⑂','⚡'][i]}</span><span>{item}</span></div>)}</div></div>
        <div className="hero-stat-strip">
          <div><span className="stat-symbol purple">⌘</span><p><b>1+</b><small>Years of Experience</small></p></div>
          <div><span className="stat-symbol cyan">〈/〉</span><p><b>3</b><small>Featured Projects</small></p></div>
          <div><span className="stat-symbol blue">◉</span><p><b>50K+</b><small>Records Processed</small></p></div>
          <div><span className="stat-symbol gold">↗</span><p><b>40%</b><small>Less Manual Reporting</small></p></div>
                </div>

        <a className="hero-scroll" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <i />
        </a>
      </div>
    </section>
  );
}


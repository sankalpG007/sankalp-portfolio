import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiBarChart2, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { skills } from '../../data/portfolio';
const categories = [
  { title: 'Engineering', label: 'LANGUAGES & BACKEND', icon: FiCode, color: '#7C6CFF', data: skills.programming },
  { title: 'Data Analytics', label: 'ANALYSIS & VISUALIZATION', icon: FiBarChart2, color: '#12C7F5', data: skills.analytics },
  { title: 'AI & Machine Learning', label: 'INTELLIGENT SYSTEMS', icon: FiCpu, color: '#A98BFF', data: skills.mlai },
  { title: 'Business Intelligence', label: 'REPORTING & DECISIONS', icon: FiTrendingUp, color: '#F4C64E', data: skills.bi },
];
export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: .12 });
  return <section id="skills" className="section-skills"><div className="section-container"><motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="section-heading-row"><div><p className="eyebrow-label">MY TOOLKIT</p><h2 className="section-title">Technologies I <span>work with.</span></h2></div><p className="section-heading-note">A practical stack for building AI products, robust data workflows, and decision-ready dashboards.</p></motion.div>
    <div className="skills-grid">{categories.map((cat, i) => { const Icon = cat.icon; return <motion.article key={cat.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * .08 }} className="skill-panel"><div className="skill-panel-heading"><span style={{ color: cat.color }}><Icon /></span><div><small>{cat.label}</small><h3>{cat.title}</h3></div></div><div className="skill-list">{cat.data.map(skill => <div key={skill.name} className="skill-line"><div><span>{skill.name}</span><small>{skill.level}%</small></div><div className="skill-track"><motion.span initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: .9, delay: .15 }} style={{ background: `linear-gradient(90deg, ${cat.color}, #6157FF)` }} /></div></div>)}</div></motion.article>; })}</div>
    <div className="toolbox-panel"><div><p className="eyebrow-label">TOOLS & PLATFORMS</p><div className="tool-chips">{skills.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div><div className="soft-skills"><p className="eyebrow-label">HOW I WORK</p><div className="tool-chips">{skills.soft.map(skill => <span key={skill}>{skill}</span>)}</div></div></div>
  </div></section>;
}

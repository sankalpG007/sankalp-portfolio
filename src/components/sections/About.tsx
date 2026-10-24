import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { FiMapPin, FiMail, FiArrowUpRight, FiBriefcase, FiCode, FiDatabase, FiZap } from 'react-icons/fi';
import { personal, stats } from '../../data/portfolio';
const statIcons = [FiDatabase, FiZap, FiCode, FiBriefcase];
export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: .15 });
  return <section id="about" className="section-about"><div className="section-container">
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }} className="about-layout">
      <div className="about-copy"><p className="eyebrow-label">ABOUT ME</p><h2 className="section-title">Curiosity meets<br /><span>practical engineering.</span></h2><p className="about-description">{personal.about}</p>
        <div className="about-details"><span><FiMapPin /> {personal.location}</span><a href={`mailto:${personal.email}`}><FiMail /> {personal.email}</a></div>
        <a href="#experience" className="text-link">Explore my journey <FiArrowUpRight /></a>
      </div>
      <div className="about-stat-grid">{stats.map((stat, i) => { const Icon = statIcons[i]; return <motion.div key={stat.label} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: .12 + i * .09 }} className="about-stat"><span className={`about-stat-icon stat-color-${i}`}><Icon /></span><div><b>{inView ? <CountUp end={stat.value} duration={1.8} separator="," /> : 0}{stat.suffix}</b><small>{stat.label}</small></div></motion.div>; })}</div>
    </motion.div>
  </div></section>;
}

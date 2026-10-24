import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiArrowUpRight, FiCode } from 'react-icons/fi';
import { useScrollProgress, useTheme } from '../../hooks';

const navLinks = [
  { label: 'Home', href: '#hero' }, { label: 'About', href: '#about' }, { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' }, { label: 'Experience', href: '#experience' }, { label: 'Contact', href: '#contact' },
];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false); const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress(); const { isDark, toggle } = useTheme();
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <>
    <div className="scroll-progress" style={{ width: `${progress}%` }} />
    <motion.nav initial={{ y: -45, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .55 }} className={`site-nav fixed top-0 left-0 right-0 z-50 ${scrolled ? 'site-nav-scrolled' : ''}`}>
      <div className="nav-inner max-w-7xl mx-auto px-6">
        <a href="#hero" className="brand-mark" aria-label="Sankalp Singh home"><span><FiCode /></span><b>Sankalp<span>.dev</span></b></a>
        <div className="desktop-nav">{navLinks.map((link, i) => <a key={link.href} href={link.href} className={i === 0 ? 'active' : ''}>{link.label}</a>)}</div>
        <div className="nav-actions"><button className="theme-toggle" onClick={toggle} aria-label="Toggle dark/light theme">{isDark ? <FiSun /> : <FiMoon />}</button><a href="#contact" className="nav-hire">Let’s Work Together <FiArrowUpRight /></a><button className="mobile-menu-toggle" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>{mobileOpen ? <FiX /> : <FiMenu />}</button></div>
      </div>
    </motion.nav>
    <AnimatePresence>{mobileOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mobile-nav">{navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}<FiArrowUpRight /></a>)}<a href="#contact" className="mobile-nav-cta" onClick={() => setMobileOpen(false)}>Let’s Work Together</a></motion.div>}</AnimatePresence>
  </>;
}

// src/components/sections/Hero.tsx
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from 'react-icons/fi';
import { personal } from '../../data/portfolio';

const socialLinks = [
  { icon: FiGithub, href: personal.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #6C63FF 0%, transparent 70%)',
            top: '-10%', left: '-5%',
            animation: 'orb-float 12s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-8 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)',
            bottom: '10%', right: '-5%',
            animation: 'orb-float 15s ease-in-out infinite reverse',
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full opacity-6 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)',
            top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            animation: 'orb-float 18s ease-in-out infinite',
          }}
        />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-sm text-white/60 font-mono">Available for opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-white mb-4"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.03em' }}
          >
            Hi, I'm{' '}
            <span className="gradient-text">Sankalp</span>
            <br />
            <span className="text-white">Singh</span>
          </motion.h1>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-display font-semibold mb-6"
            style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', color: '#A8A0FF' }}
          >
            <TypeAnimation
              sequence={[
                'AI/ML Engineer', 2500,
                'Data Analyst', 2500,
                'ML Developer', 2500,
                'Analytics Engineer', 2500,
                'AI Systems Builder', 2500,
              ]}
              repeat={Infinity}
              cursor
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-white/50 text-lg mb-10 max-w-lg leading-relaxed"
          >
            {personal.tagline} Based in{' '}
            <span className="text-accent-cyan font-medium">{personal.location}</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a href="#projects" className="btn-primary flex items-center gap-2">
              View My Work
              <FiArrowDown size={16} />
            </a>
            <a
              href={personal.resumeUrl}
              download
              className="btn-outline flex items-center gap-2"
            >
              <FiDownload size={16} />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-accent/40 hover:bg-accent/10 transition-all duration-300 hover:scale-110"
              >
                <Icon size={18} />
              </a>
            ))}
            <span className="text-white/20 text-sm ml-2 font-mono">/ {personal.email}</span>
          </motion.div>
        </div>

        {/* Right: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative">
            {/* Central avatar ring */}
            <div
              className="relative w-80 h-80 rounded-full flex items-center justify-center"
              style={{ animation: 'float 6s ease-in-out infinite' }}
            >
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-accent/20 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-accent-cyan/10" />

              {/* Avatar */}
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-accent via-accent-violet to-accent-cyan flex items-center justify-center shadow-2xl animate-pulse-glow">
                <span
                  className="font-display font-black text-white"
                  style={{ fontSize: '5rem', letterSpacing: '-0.05em' }}
                >
                  S
                </span>
              </div>

              {/* Floating tech badges */}
              {[
                { label: 'Python', pos: 'top-0 left-0', color: '#6C63FF', emoji: '🐍' },
                { label: 'Power BI', pos: 'top-0 right-0', color: '#F59E0B', emoji: '📊' },
                { label: 'ML', pos: 'bottom-0 left-0', color: '#10B981', emoji: '🤖' },
                { label: 'SQL', pos: 'bottom-0 right-0', color: '#00D4FF', emoji: '🗄️' },
              ].map((badge, i) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className={`absolute ${badge.pos} glass border border-white/10 px-3 py-2 rounded-xl flex items-center gap-2`}
                  style={{ transform: 'translate(20%, 20%)' }}
                >
                  <span className="text-lg">{badge.emoji}</span>
                  <span className="text-xs font-mono font-semibold" style={{ color: badge.color }}>
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}

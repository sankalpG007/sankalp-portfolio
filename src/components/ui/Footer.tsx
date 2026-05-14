// src/components/ui/Footer.tsx
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { personal } from '../../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-void border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent-cyan flex items-center justify-center font-display font-bold text-white text-lg">
              S
            </div>
            <div>
              <p className="font-display font-bold text-white text-sm">Sankalp Singh</p>
              <p className="text-xs text-white/30 font-mono">AI/ML Engineer • Data Analyst</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: FiGithub, href: personal.github, label: 'GitHub' },
              { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
              { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg glass border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:border-accent/40 transition-all"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-mono">
            © {year} Sankalp Singh. All rights reserved.
          </p>
          <p className="text-white/20 text-xs flex items-center gap-1.5">
            Built with <FiHeart size={11} className="text-accent" /> using React + Vite + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

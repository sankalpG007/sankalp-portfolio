// src/components/sections/Leadership.tsx
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { leadership } from '../../data/portfolio';

export default function Leadership() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="leadership" className="py-28 bg-void">
      <div className="absolute inset-0 bg-grid" style={{ position: 'absolute' }} />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">// beyond code</p>
          <h2 className="section-heading text-white mb-4">
            Leadership & <span className="gradient-text">Activities</span>
          </h2>
          <p className="text-white/40 text-lg mb-12 max-w-xl">
            Building communities, leading teams, and contributing beyond technical work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {leadership.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 flex gap-5"
              style={{ border: `1px solid ${item.color}15` }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-white mb-0.5">{item.role}</h3>
                <p className="font-medium text-sm mb-1" style={{ color: item.color }}>{item.org}</p>
                <p className="text-xs text-white/30 mb-3">{item.institution}</p>
                <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

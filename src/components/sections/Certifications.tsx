// src/components/sections/Certifications.tsx
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { certifications } from '../../data/portfolio';

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">// credentials</p>
          <h2 className="section-heading text-white mb-4">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="text-white/40 text-lg mb-12 max-w-xl">
            Industry-recognized certifications from leading institutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass glass-hover rounded-2xl p-6 group"
              style={{ border: `1px solid ${cert.color}15` }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${cert.color}18`, border: `1px solid ${cert.color}30` }}
              >
                {cert.icon}
              </div>

              <h3 className="font-medium text-white text-sm mb-2 leading-snug">{cert.name}</h3>
              <p className="text-xs font-mono" style={{ color: cert.color }}>{cert.issuer}</p>

              {/* Verified badge */}
              <div className="flex items-center gap-1.5 mt-4">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                <span className="text-xs text-white/30 font-mono">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

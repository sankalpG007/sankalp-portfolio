// src/components/sections/Timeline.tsx
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { experience, education } from '../../data/portfolio';

function TimelineItem({
  item,
  index,
  inView,
}: {
  item: typeof experience[0] | typeof education[0];
  index: number;
  inView: boolean;
}) {
  const isExp = 'bullets' in item;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-12 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div
        className="absolute left-3 top-8 bottom-0 w-px"
        style={{ background: `linear-gradient(180deg, ${item.color}60 0%, transparent 100%)` }}
      />
      {/* Dot */}
      <div
        className="absolute left-0 top-2 w-7 h-7 rounded-full flex items-center justify-center text-sm border-2"
        style={{
          background: `${item.color}15`,
          borderColor: `${item.color}50`,
          boxShadow: `0 0 12px ${item.color}30`,
        }}
      >
        {item.icon}
      </div>

      {/* Card */}
      <div className="glass rounded-2xl p-6 glass-hover">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display font-bold text-white text-lg">
              {isExp ? (item as typeof experience[0]).role : (item as typeof education[0]).degree}
            </h3>
            <p className="font-medium" style={{ color: item.color }}>
              {isExp ? (item as typeof experience[0]).company : (item as typeof education[0]).institution}
            </p>
            {!isExp && (
              <p className="text-white/40 text-sm">{(item as typeof education[0]).location}</p>
            )}
          </div>
          <div className="text-right">
            <span className="font-mono text-xs text-white/40 bg-white/5 px-3 py-1.5 rounded-lg block">
              {item.period}
            </span>
            {!isExp && (
              <span
                className="font-mono text-xs mt-2 inline-block px-2 py-1 rounded-md"
                style={{
                  background: `${item.color}18`,
                  color: item.color,
                  border: `1px solid ${item.color}30`,
                }}
              >
                {(item as typeof education[0]).status}
              </span>
            )}
            {isExp && (
              <span className="font-mono text-xs mt-2 text-white/30 block">
                {(item as typeof experience[0]).type}
              </span>
            )}
          </div>
        </div>

        {isExp && (
          <ul className="space-y-2">
            {(item as typeof experience[0]).bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-white/55 text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default function Timeline() {
  const [expRef, expInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [eduRef, eduInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience */}
          <div ref={expRef}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={expInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <p className="section-label mb-4">// work experience</p>
              <h2 className="section-heading text-white">
                Where I've <span className="gradient-text">Worked</span>
              </h2>
            </motion.div>
            <div>
              {experience.map((exp, i) => (
                <TimelineItem key={i} item={exp} index={i} inView={expInView} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div ref={eduRef}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={eduInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <p className="section-label mb-4">// education</p>
              <h2 className="section-heading text-white">
                How I <span className="gradient-text-warm">Learned</span>
              </h2>
            </motion.div>
            <div>
              {education.map((edu, i) => (
                <TimelineItem key={i} item={edu} index={i} inView={eduInView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

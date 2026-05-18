// src/components/sections/Skills.tsx
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio';

const categories = [
  { key: 'programming', label: 'Programming', icon: '💻', color: '#6C63FF' },
  { key: 'analytics', label: 'Data Analytics', icon: '📊', color: '#00D4FF' },
  { key: 'mlai', label: 'ML & AI', icon: '🤖', color: '#8B5CF6' },
  { key: 'bi', label: 'BI Tools', icon: '📈', color: '#10B981' },
];

type SkillItem = { name: string; level: number };

function SkillBar({ skill, color, delay, inView }: {
  skill: SkillItem; color: string; delay: number; inView: boolean;
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-white/80 text-sm font-medium">{skill.name}</span>
        <span className="text-xs font-mono" style={{ color }}>{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('programming');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  const activeData = categories.find(c => c.key === active)!;
  const activeSkills = skills[active as keyof Pick<typeof skills,
  'programming' | 'analytics' | 'mlai' | 'bi'
>] as SkillItem[];

  return (
    <section id="skills" className="relative py-28 bg-void">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">// what I know</p>
          <h2 className="section-heading text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-white/40 text-lg mb-12 max-w-xl">
            A curated stack of tools and technologies I use to build intelligent, data-driven systems.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat, i) => (
            <motion.button
              type="button"
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => setActive(cat.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                active === cat.key
                  ? 'text-white border'
                  : 'glass text-white/50 hover:text-white/80'
              }`}
              style={active === cat.key ? {
                background: `${cat.color}18`,
                borderColor: `${cat.color}50`,
                boxShadow: `0 0 20px ${cat.color}20`,
              } : { border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skill Bars */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="text-2xl">{activeData.icon}</span>
              <h3 className="font-display font-bold text-white text-lg">{activeData.label}</h3>
            </div>
            {activeSkills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                color={activeData.color}
                delay={0.1 + i * 0.08}
                inView={inView}
              />
            ))}
          </motion.div>

          {/* Tools & Soft Skills */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass rounded-2xl p-8"
            >
              <p className="section-label mb-5">// tools & platforms</p>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map(tool => (
                  <span key={tool} className="tag">{tool}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass rounded-2xl p-8"
            >
              <p className="section-label mb-5">// soft skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.soft.map(s => (
                  <span
                    key={s}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white/70"
                    style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.15)' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* AI Focus card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(0,212,255,0.08) 100%)',
                border: '1px solid rgba(108,99,255,0.25)',
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 blur-2xl"
                style={{ background: 'radial-gradient(circle, #6C63FF, transparent)' }} />
              <p className="section-label mb-3">// current focus</p>
              <h3 className="font-display font-bold text-white text-xl mb-2">
                Agentic AI & LLM Systems
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Exploring LLM agents, RAG pipelines, and local model deployment 
                to build cost-efficient, privacy-first AI applications.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

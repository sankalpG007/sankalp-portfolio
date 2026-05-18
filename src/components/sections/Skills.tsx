// src/components/sections/Skills.tsx

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/portfolio';

const categories = [
  {
    title: 'Programming',
    icon: '💻',
    color: '#6C63FF',
    data: skills.programming,
  },
  {
    title: 'Data Analytics',
    icon: '📊',
    color: '#00D4FF',
    data: skills.analytics,
  },
  {
    title: 'ML & AI',
    icon: '🤖',
    color: '#8B5CF6',
    data: skills.mlai,
  },
  {
    title: 'BI Tools',
    icon: '📈',
    color: '#10B981',
    data: skills.bi,
  },
];

function SkillBar({
  name,
  level,
  color,
}: {
  name: string;
  level: number;
  color: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm text-white/80">{name}</span>
        <span className="text-xs text-white/50">{level}%</span>
      </div>

      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section id="skills" className="relative py-28 bg-void">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">// technical expertise</p>

          <h2 className="section-heading text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>

          <p className="text-white/40 text-lg mb-14 max-w-2xl">
            Technologies and tools I use to build scalable AI systems,
            analytics dashboards, and intelligent applications.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-8 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{
                    background: `${category.color}20`,
                    border: `1px solid ${category.color}40`,
                  }}
                >
                  {category.icon}
                </div>

                <h3 className="text-white font-bold text-xl">
                  {category.title}
                </h3>
              </div>

              {category.data.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={category.color}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Bottom Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Tools */}
          <div className="glass rounded-2xl p-8">
            <p className="section-label mb-5">// tools & platforms</p>

            <div className="flex flex-wrap gap-3">
              {skills.tools.map((tool) => (
                <span key={tool} className="tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="glass rounded-2xl p-8">
            <p className="section-label mb-5">// soft skills</p>

            <div className="flex flex-wrap gap-3">
              {skills.soft.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-xl text-sm text-white/70"
                  style={{
                    background: 'rgba(108,99,255,0.08)',
                    border: '1px solid rgba(108,99,255,0.15)',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
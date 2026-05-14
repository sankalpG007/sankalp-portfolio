// src/components/sections/About.tsx
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { FiMapPin, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personal, stats } from '../../data/portfolio';

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Label */}
          <p className="section-label mb-4">// who I am</p>
          <h2 className="section-heading text-white mb-16">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              {personal.about}
            </p>

            <div className="space-y-3 mb-8">
              {[
                { icon: FiMapPin, text: personal.location, color: '#6C63FF' },
                { icon: FiMail, text: personal.email, color: '#00D4FF' },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3 text-white/50">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}20`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={14} style={{ color }} />
                  </div>
                  <span className="font-mono text-sm">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 text-sm py-2"
              >
                <FiGithub size={16} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 text-sm py-2"
              >
                <FiLinkedin size={16} /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass glass-hover rounded-2xl p-6 text-center"
              >
                <div className="font-display font-black gradient-text mb-2"
                  style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}
                >
                  {inView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      delay={0.3 + i * 0.15}
                      separator=","
                    />
                  ) : '0'}
                  {stat.suffix}
                </div>
                <div className="text-white/50 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GitHub stats embed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 glass rounded-2xl p-8"
        >
          <p className="section-label mb-6">// github activity</p>
          <div className="flex flex-wrap gap-6 justify-center">
            <img
              src={`https://github-readme-stats.vercel.app/api?username=sankalpg007&show_icons=true&theme=transparent&hide_border=true&title_color=6C63FF&text_color=A8A0FF&icon_color=00D4FF`}
              alt="GitHub Stats"
              className="rounded-xl max-w-full"
              loading="lazy"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=sankalpg007&layout=compact&theme=transparent&hide_border=true&title_color=6C63FF&text_color=A8A0FF`}
              alt="Top Languages"
              className="rounded-xl max-w-full"
              loading="lazy"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

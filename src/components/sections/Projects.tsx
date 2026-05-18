// src/components/sections/Projects.tsx

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiX,
  FiArrowUpRight,
} from 'react-icons/fi';

import { projects } from '../../data/portfolio';

type Project = typeof projects[0];

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{
          background: 'rgba(3,3,10,0.85)',
          backdropFilter: 'blur(12px)',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 30 }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="glass rounded-3xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
          style={{
            border: `1px solid ${project.color}30`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                style={{
                  background: `${project.color}18`,
                  border: `1px solid ${project.color}30`,
                }}
              >
                {project.icon}
              </div>

              <div>
                <h3 className="font-display font-bold text-white text-xl">
                  {project.title}
                </h3>

                <p
                  className="text-sm"
                  style={{ color: project.color }}
                >
                  {project.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white transition-colors"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Description */}
          <p className="text-white/60 leading-relaxed mb-6">
            {project.longDescription}
          </p>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl p-4 text-center"
                style={{
                  background: `${project.color}10`,
                  border: `1px solid ${project.color}20`,
                }}
              >
                <div className="font-display font-bold text-white text-xl">
                  {m.value}
                </div>

                <div className="text-xs text-white/40 mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mb-6">
            <p className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3">
              Key Features
            </p>

            <ul className="space-y-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-white/60 text-sm"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: project.color }}
                  />

                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mb-8">
            <p className="text-xs text-white/30 uppercase tracking-widest font-mono mb-3">
              Tech Stack
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex items-center gap-2 text-sm flex-1 justify-center"
            >
              <FiGithub size={15} />
              View Code
            </a>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 text-sm flex-1 justify-center"
              >
                <FiExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({
  project,
  index,
  inView,
  onClick,
}: {
  project: Project;
  index: number;
  inView: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      className="glass glass-hover rounded-2xl p-6 cursor-pointer group relative overflow-hidden"
      onClick={onClick}
      style={{
        border: `1px solid ${project.color}15`,
      }}
    >
      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-20 blur-2xl rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${project.color}, transparent)`,
          transform: 'translate(30%,-30%)',
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
          style={{
            background: `${project.color}15`,
            border: `1px solid ${project.color}25`,
          }}
        >
          {project.icon}
        </div>

        <div className="flex items-center gap-2">
          {project.featured && (
            <span
              className="text-xs font-mono px-2 py-1 rounded-md"
              style={{
                background: `${project.color}15`,
                color: project.color,
                border: `1px solid ${project.color}30`,
              }}
            >
              Featured
            </span>
          )}

          <FiArrowUpRight
            size={18}
            className="text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-white text-lg mb-1">
        {project.title}
      </h3>

      <p
        className="text-xs font-medium mb-3"
        style={{ color: project.color }}
      >
        {project.subtitle}
      </p>

      <p className="text-white/50 text-sm leading-relaxed mb-5 line-clamp-2">
        {project.description}
      </p>

      {/* Metrics */}
      <div className="flex gap-4 mb-5">
        {project.metrics.slice(0, 2).map((m) => (
          <div key={m.label}>
            <div className="font-display font-bold text-white text-sm">
              {m.value}
            </div>

            <div className="text-xs text-white/30">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}

        {project.tech.length > 4 && (
          <span className="tag">
            +{project.tech.length - 4}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="projects"
      className="relative py-28 bg-void"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">
            // what I've built
          </p>

          <h2 className="section-heading text-white mb-4">
            Featured{' '}
            <span className="gradient-text">
              Projects
            </span>
          </h2>

          <p className="text-white/40 text-lg mb-12 max-w-xl">
            Real-world AI, machine learning, and
            analytics projects focused on solving
            practical business problems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              inView={inView}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
       <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={inView ? { opacity: 1, y: 0 } : {}}
  transition={{ delay: 0.6 }}
  className="relative z-20 mt-14 text-center"
>
  <a
    href="https://github.com/sankalpG007?tab=repositories"
    target="_blank"
    rel="noopener noreferrer"
    className="btn-outline inline-flex items-center gap-2 relative z-20"
  >
    <FiGithub size={16} />
    See All Projects on GitHub
  </a>
</motion.div>
      </div>

      {/* Modal */}
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
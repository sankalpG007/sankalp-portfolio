
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowUpRight,
  FiX,
  FiExternalLink,
  FiActivity,
  FiDatabase,
  FiCpu,
} from 'react-icons/fi';
import { projects } from '../../data/portfolio';

type Project = (typeof projects)[number];

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === 'memory') {
    return (
      <div className="project-visual visual-memory">
        <div className="visual-window">
          <span className="window-dots">● ● ●</span>
          <span className="visual-window-label">MEMORY GRAPH / LIVE</span>
          <div className="memory-network">
            <i /><i /><i /><i /><i /><i /><i />
            <b /><b /><b />
          </div>
          <div className="visual-caption">
            Semantic retrieval <strong>+35%</strong>
          </div>
        </div>
        <span className="visual-side-note">LOCAL LLM · FAISS</span>
      </div>
    );
  }

  if (kind === 'finance') {
    return (
      <div className="project-visual visual-finance">
        <div className="finance-top">
          <span>EXPENSE OVERVIEW</span>
          <b>↗ +30%</b>
        </div>
        <div className="finance-kpis">
          <div>
            <small>MONTHLY SPEND</small>
            <b>₹42,850</b>
          </div>
          <div>
            <small>CATEGORIES</small>
            <b>08</b>
          </div>
        </div>
        <div className="finance-chart">
          {[35, 54, 42, 75, 48, 88, 64, 98, 59, 78, 48, 70].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="finance-legend">
          <span><i /> Classified expenses</span>
          <span>MODEL / SC-KIT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-bi">
      <div className="bi-top">
        <span>OPERATIONS INTELLIGENCE</span>
        <span>● CONNECTED</span>
      </div>
      <div className="bi-metrics">
        <div><small>DATA QUALITY</small><b>99.2%</b></div>
        <div><small>TIME SAVED</small><b>40%</b></div>
        <div><small>REPORTS</small><b>LIVE</b></div>
      </div>
      <div className="bi-chart">
        <div className="bi-y-labels">
          <span>100</span>
          <span>75</span>
          <span>50</span>
          <span>25</span>
        </div>
        <svg viewBox="0 0 340 100" role="img" aria-label="Illustrative analytics trend chart">
          <path
            d="M0 85 C25 78 30 43 58 55 S92 80 116 48 S150 38 175 47 S212 12 236 32 S278 61 300 20 S325 22 340 8"
            fill="none"
            stroke="#13c7f5"
            strokeWidth="3"
          />
          <path
            d="M0 85 C25 78 30 43 58 55 S92 80 116 48 S150 38 175 47 S212 12 236 32 S278 61 300 20 S325 22 340 8 L340 100 L0 100Z"
            fill="url(#biFill)"
            opacity=".22"
          />
          <defs>
            <linearGradient id="biFill" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#13c7f5" />
              <stop offset="1" stopColor="#13c7f5" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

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
        className="project-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="project-modal"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <FiX />
          </button>

          <p className="eyebrow-label">PROJECT / {project.number}</p>
          <h3>{project.title}</h3>
          <p className="project-modal-subtitle">{project.subtitle}</p>

          <ProjectVisual kind={project.visual} />

          <p className="project-modal-description">
            {project.longDescription}
          </p>

          <div className="project-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <b>{metric.value}</b>
                <small>{metric.label}</small>
              </div>
            ))}
          </div>

          <h4>What it includes</h4>

          <ul className="project-feature-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <div className="tool-chips project-modal-tags">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-modal-actions">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-button hero-button-primary"
              >
                Open Live Project <FiExternalLink />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-button hero-button-secondary"
              >
                View GitHub <FiArrowUpRight />
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState('all');

  const visibleProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  const filters = [
    { label: 'All projects', value: 'all' },
    { label: 'AI & ML', value: 'ai' },
    { label: 'Data & BI', value: 'bi' },
    { label: 'Machine learning', value: 'ml' },
  ];

  return (
    <section id="projects" className="section-projects">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading-row projects-heading"
        >
          <div>
            <p className="eyebrow-label">SELECTED WORK</p>
            <h2 className="section-title">
              A few things I’ve <span>built.</span>
            </h2>
          </div>
          <p className="section-heading-note">
            A mix of intelligent systems and analytics tools—designed around
            real workflows, not just demos.
          </p>
        </motion.div>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.value}
              className={filter === f.value ? 'selected' : ''}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, i) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`project-card project-card-${project.visual}`}
            >
              <button
                className="project-card-open"
                onClick={() => setSelected(project)}
                aria-label={`View ${project.title} case study`}
              >
                <div className="project-card-top">
                  <span>{project.number} / CASE STUDY</span>
                  <FiArrowUpRight />
                </div>

                <ProjectVisual kind={project.visual} />

                <div className="project-card-copy">
                  <div className="project-card-title-row">
                    <div>
                      <p>{project.subtitle}</p>
                      <h3>{project.title}</h3>
                    </div>
                    <span className="project-type-icon">
                      {project.visual === 'memory' ? (
                        <FiCpu />
                      ) : project.visual === 'finance' ? (
                        <FiActivity />
                      ) : (
                        <FiDatabase />
                      )}
                    </span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-card-tags">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span>Explore case study <FiArrowUpRight /></span>
                    <small>Click to inspect</small>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>

        <div className="projects-bottom">
          <span>MORE EXPERIMENTS & CODE ON GITHUB</span>
          <a
            href="https://github.com/sankalpg007"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub <FiArrowUpRight />
          </a>
        </div>
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

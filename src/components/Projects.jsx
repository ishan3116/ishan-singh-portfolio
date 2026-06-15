import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiX } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import ProjectCard from './ProjectCard';
import { projects, projectFilters } from '../data/projects';

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter))),
    [filter]
  );

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="relative scroll-mt-20 bg-surface">
      <div className="section-container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">My Recent Works</h2>
            <p className="mt-3 text-fg-soft">
              A selection of projects across machine learning, big data, and full-stack development.
            </p>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.05}>
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                  filter === f ? 'border-accent text-white' : 'border-line text-fg-soft hover:text-accent'
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <motion.div
          key={filter}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
            >
              <div className="relative h-28" style={{ background: selected.gradient }}>
                <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white transition-colors hover:text-accent-light"
                >
                  <FiX size={18} />
                </button>
              </div>

              <div className="p-7">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-accent">
                  {selected.category}
                </p>
                <h3 className="font-display text-2xl font-bold text-fg">{selected.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-soft">{selected.description}</p>

                <h4 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-widest text-fg-muted">
                  Tech stack
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-line bg-card px-2.5 py-1 text-xs text-fg-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  {selected.github ? (
                    <a href={selected.github} target="_blank" rel="noreferrer" className="btn-primary">
                      <FiGithub /> View on GitHub
                    </a>
                  ) : (
                    <span className="btn-secondary cursor-not-allowed opacity-60">
                      <FiGithub /> Repo coming soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

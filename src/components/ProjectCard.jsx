import { motion } from 'framer-motion';
import { FiGithub, FiArrowUpRight } from 'react-icons/fi';

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8 }}
      onClick={() => onOpen(project)}
      className="group relative aspect-[16/12] cursor-pointer overflow-hidden rounded-2xl border border-line"
    >
      {/* Gradient backdrop (stands in for a project screenshot) */}
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
        style={{ background: project.gradient }}
      />
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      {/* Dark scrim for legibility (kept dark in both themes) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

      {/* Hover arrow */}
      <span className="absolute right-5 top-5 grid h-11 w-11 -translate-y-2 place-items-center rounded-full bg-accent text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <FiArrowUpRight size={20} />
      </span>

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`${project.title} on GitHub`}
          className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-all duration-300 hover:text-accent group-hover:opacity-100"
        >
          <FiGithub size={18} />
        </a>
      )}

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-accent-light">
          {project.category}
        </p>
        <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/12 px-2.5 py-1 text-xs font-medium text-white backdrop-blur"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { techStack, extraSkills } from '../data/skills';

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 bg-surface">
      <div className="section-container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">My Skills</h2>
            <p className="mt-3 text-fg-soft">Technologies and tools I use to bring ideas to life.</p>
          </div>
        </ScrollReveal>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-4xl grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-6"
        >
          {techStack.map(({ name, Icon }) => (
            <motion.div
              key={name}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="card group flex flex-col items-center gap-3 px-3 py-7 hover:border-accent/30 hover:bg-card-hover"
            >
              <Icon className="text-3xl text-fg-soft transition-colors duration-300 group-hover:text-accent" />
              <span className="text-center text-xs font-medium text-fg-soft sm:text-sm">{name}</span>
            </motion.div>
          ))}
        </motion.div>

        <ScrollReveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-fg-muted">
              Also working with
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {extraSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm text-fg-soft transition-colors hover:border-accent/40 hover:text-fg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward } from 'react-icons/fa6';
import ScrollReveal from './ScrollReveal';
import { certifications } from '../data/certifications';

const education = [
  {
    period: 'Expected 2027',
    title: 'B.Tech — Computer Science (IT)',
    place: 'SRM Institute of Science and Technology · CGPA 8.94',
  },
  {
    period: '2023',
    title: 'Higher Secondary Education (HSC)',
    place: 'Jakarta Intercultural School',
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function Timeline({ entries }) {
  return (
    <motion.div
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="ml-2"
    >
      {entries.map((entry, i) => (
        <motion.div
          key={entry.title}
          variants={itemVariants}
          className={`relative pl-7 ${i === entries.length - 1 ? 'pb-0' : 'pb-8'} ${
            i === entries.length - 1 ? 'border-l-2 border-transparent' : 'border-l-2 border-line'
          }`}
        >
          <span className="absolute -left-[8px] top-1 h-3.5 w-3.5 rounded-full border-[3px] border-accent bg-canvas" />
          <span className="mb-2 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
            {entry.period}
          </span>
          <h4 className="text-base font-semibold text-fg">{entry.title}</h4>
          <p className="mt-0.5 text-sm text-fg-soft">{entry.place}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function Resume() {
  const certEntries = certifications.map((c) => ({
    period: c.issuer,
    title: c.name,
    place: 'Certified credential',
  }));

  return (
    <section id="resume" className="relative scroll-mt-20">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="right">
            <h3 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold text-fg">
              <FaGraduationCap className="text-accent" /> Education
            </h3>
            <Timeline entries={education} />
          </ScrollReveal>

          <ScrollReveal direction="left">
            <h3 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold text-fg">
              <FaAward className="text-accent" /> Certifications
            </h3>
            <Timeline entries={certEntries} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

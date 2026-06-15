import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { FaLaptopCode, FaBrain, FaDatabase, FaCloud } from 'react-icons/fa6';
import ScrollReveal from './ScrollReveal';

const areas = [
  {
    icon: FaLaptopCode,
    title: 'Full-Stack Development',
    text: 'I build end-to-end web apps with React on the front end and FastAPI / Flask on the back end, wired to MySQL, Supabase, or Firebase for real-time, reliable data.',
  },
  {
    icon: FaBrain,
    title: 'Machine Learning',
    text: 'From feature engineering to model selection, I train and evaluate models (Random Forest, XGBoost, Scikit-learn), tackle imbalanced data with SMOTE, and validate with precision, recall, F1, and AUC-ROC.',
  },
  {
    icon: FaDatabase,
    title: 'Big Data & Analytics',
    text: 'I process large datasets at scale with Apache Spark and Spark MLlib, designing distributed pipelines that stay performant as data volume grows.',
  },
  {
    icon: FaCloud,
    title: 'Cloud & Deployment',
    text: 'As an AWS Certified Developer, I integrate and deploy cloud services for scalability and reliability — shipping projects that run well beyond localhost.',
  },
];

export default function Expertise() {
  const [open, setOpen] = useState(0);

  return (
    <section id="expertise" className="relative scroll-mt-20">
      <div className="section-container">
        <ScrollReveal>
          <div className="section-header">
            <h2 className="section-title">What I Do</h2>
            <p className="mt-3 text-fg-soft">
              The areas I focus on — turning hard problems into systems that hold up at scale.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mx-auto max-w-3xl space-y-4">
            {areas.map((area, i) => {
              const Icon = area.icon;
              const isOpen = open === i;
              return (
                <div
                  key={area.title}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen ? 'border-accent/40 bg-card-hover' : 'border-line bg-card'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-card-hover"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                        <Icon size={18} />
                      </span>
                      <span className="text-base font-semibold text-fg sm:text-lg">{area.title}</span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                        isOpen ? 'border-accent bg-accent text-white' : 'border-line text-fg-soft'
                      }`}
                    >
                      <FiPlus size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pl-20 text-[15px] leading-relaxed text-fg-soft">
                          {area.text}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

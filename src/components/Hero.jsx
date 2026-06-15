import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import TypeWriter from './TypeWriter';
import { socialLinks } from '../data/socialLinks';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* Glow accent top-right */}
      <div className="pointer-events-none absolute -right-20 -top-32 h-[600px] w-[600px] rounded-full bg-radial-glow" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        {/* Left: content */}
        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.p variants={item} className="mb-3 flex items-center justify-center gap-2 text-lg font-semibold tracking-wide text-accent lg:justify-start">
            <span className="inline-block origin-[70%_70%] animate-wave text-2xl">👋</span>
            I am Ishan Singh
          </motion.p>

          <motion.h1
            variants={item}
            className="min-h-[7rem] bg-gradient-to-br from-white to-zinc-400 bg-clip-text font-display text-[2.75rem] font-extrabold leading-[1.1] tracking-tight text-transparent sm:min-h-[8rem] sm:text-6xl"
          >
            <TypeWriter words={['Software Engineer', 'ML Researcher', 'Full Stack Developer', 'AWS Developer']} />
          </motion.h1>

          <motion.p variants={item} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-fg-soft lg:mx-0">
            Final-year CS undergrad at SRM Institute of Science and Technology. I build scalable
            systems, publish ML research, and hold AWS &amp; SAP certifications.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href="/resume.pdf" download className="btn-primary">
              Download CV <FiDownload />
            </a>
            <button type="button" onClick={() => scrollTo('contact')} className="btn-secondary">
              Let&apos;s Talk <FiArrowRight />
            </button>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center justify-center gap-4 lg:justify-start">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={name}
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-fg-soft transition-all hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: arch portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative order-first flex justify-center lg:order-last"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/40 blur-[80px]" aria-hidden="true" />
          <div className="relative h-[420px] w-[330px] overflow-hidden rounded-[200px_200px_20px_20px] border-2 border-accent/25 bg-surface sm:h-[480px] sm:w-[380px]">
            {/* TODO: replace this placeholder with your photo.
                Drop a file at src/assets/images/profile.jpg, import it, and use:
                <img src={profile} alt="Ishan Singh" className="h-full w-full object-cover" /> */}
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-radial-glow text-center">
              <span className="bg-accent-gradient bg-clip-text font-display text-7xl font-extrabold text-transparent">IS</span>
              <span className="text-xs uppercase tracking-[0.2em] text-fg-muted">Add your photo</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

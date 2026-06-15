import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const stats = [
  { value: '8.94', label: 'CGPA' },
  { value: '3+', label: 'Projects Built' },
  { value: '1', label: 'Research Paper' },
  { value: '4', label: 'Certifications' },
];

function CountUp({ value }) {
  const match = String(value).match(/^([\d.]+)(.*)$/);
  const target = parseFloat(match?.[1] ?? '0');
  const suffix = match?.[2] ?? '';
  const decimals = (match?.[1]?.split('.')[1] ?? '').length;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState((0).toFixed(decimals));

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-6 py-10 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="card p-7 text-center hover:-translate-y-1.5 hover:border-accent/30 hover:bg-card-hover"
          >
            <span className="block font-display text-4xl font-extrabold text-fg sm:text-[2.6rem]">
              <CountUp value={stat.value} />
            </span>
            <span className="mt-1.5 block text-xs uppercase tracking-[0.12em] text-fg-muted">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

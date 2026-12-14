import { motion } from 'framer-motion';

export default function Reveal({ children, delay = 0, y = 40, x = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ kicker, title }) {
  return (
    <Reveal className="section-title">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      <i className="underline" />
    </Reveal>
  );
}

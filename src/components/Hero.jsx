import { motion } from 'framer-motion';
import { profile } from '../data.js';
const ease = [0.22, 1, 0.36, 1];
const slide = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 1.1, ease, delay: 0.2 + i * 0.14 } }) };
export default function Hero() {
  const lines = [profile.name, profile.role];
  return (
    <header className="wrap hero">
      <motion.span className="avail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }}>
        <i className="dot" />Available for work
      </motion.span>
      <h1>
        {lines.map((t, i) => (
          <span className="mask" key={t}>
            <motion.span style={{ display: 'block' }} className={i ? 'grad' : ''} custom={i} variants={slide} initial="hidden" animate="show">{t}</motion.span>
          </span>
        ))}
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.9, ease }}>{profile.intro}</motion.p>
      <span className="scroll">Scroll</span>
    </header>
  );
}

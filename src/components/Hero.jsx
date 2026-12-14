import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data.js';

const ease = [0.22, 1, 0.36, 1];
const slide = {
  hidden: { y: '110%' },
  show: (i) => ({ y: 0, transition: { duration: 1.0, ease, delay: 0.15 + i * 0.12 } }),
};

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const lines = [profile.name, profile.role];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <header id="top" className="wrap hero">
      <motion.span
        className="avail"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.08, duration: 0.7 }}
      >
        {profile.location} · {profile.availability}
      </motion.span>

      <h1>
        {lines.map((t, i) => (
          <span className="mask" key={t}>
            <motion.span
              style={{ display: 'block' }}
              className={i ? 'grad' : ''}
              custom={i}
              variants={slide}
              initial="hidden"
              animate="show"
            >
              {t}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.8, ease }}
      >
        {profile.intro}
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7, ease }}
      >
        <a href="#work" className="btn-primary">
          Explore selected works
        </a>
        <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
          {copied ? 'Email copied' : 'Copy email'}
        </button>
      </motion.div>

      <a href="#toolkit" className="scroll" aria-label="Scroll to toolkit">
        Scroll
      </a>
    </header>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data.js';
export default function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard.writeText(profile.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  return (
    <footer id="contact"><motion.div className="wrap" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
      <span className="lbl">What's next?</span>
      <h2>Let's build <span className="grad">something scalable.</span></h2>
      <div className="links">
        <button onClick={copy}>{copied ? 'Copied' : 'Copy email'}</button>
        <a href={profile.resume}>Resume ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href={profile.github} target="_blank" rel="noopener">GitHub ↗</a>
      </div>
      <p className="copy">© {new Date().getFullYear()} {profile.name}. Engineered in Pune.</p>
    </motion.div></footer>
  );
}

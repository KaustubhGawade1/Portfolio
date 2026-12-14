import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data.js';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });

  return (
    <footer id="contact">
      <motion.div
        className="wrap"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="lbl">What's next?</span>
        <h2>
          Let's build <span className="grad">something scalable.</span>
        </h2>

        <div className="links">
          <button type="button" onClick={copy}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <a href={`mailto:${profile.email}`}>Send email ↗</a>
          <a
            href={profile.resume}
            download="Kaustubh_Gawade_Resume.pdf"
          >
            Download resume
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>

        <p className="copy">
          © {new Date().getFullYear()} {profile.name}. Engineered in Pune.
        </p>
      </motion.div>
    </footer>
  );
}

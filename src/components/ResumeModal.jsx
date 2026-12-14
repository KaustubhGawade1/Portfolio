import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { certs, journey, profile, projects, stack } from '../data.js';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        className="modal-sheet resume-sheet"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-top">
          <div>
            <span className="kicker">Curriculum Vitae · {profile.location}</span>
            <h3 id="resume-modal-title">{profile.name}</h3>
            <p className="resume-role">
              {profile.role} · {profile.email}
            </p>
          </div>

          <div className="resume-actions">
            <button type="button" className="btn-secondary" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Close resume">
              ✕
            </button>
          </div>
        </div>

        <div className="resume-body">
          <div className="resume-block">
            <div className="lbl">Summary</div>
            <p>{profile.intro}</p>
          </div>

          <div className="resume-block">
            <div className="lbl">Selected Engineering Projects</div>
            <ul className="resume-list">
              {projects.map((p) => (
                <li key={p.id}>
                  <div className="resume-item-head">
                    <strong>{p.title}</strong>
                    <span className="mono">{p.kicker}</span>
                  </div>
                  <p>{p.summary}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="resume-cols">
            <div className="resume-block">
              <div className="lbl">Experience &amp; Education</div>
              <ul className="resume-list">
                {journey.map((j) => (
                  <li key={j.id}>
                    <div className="resume-item-head">
                      <strong>{j.title}</strong>
                      <span className="mono">{j.time}</span>
                    </div>
                    <p>{j.role} — {j.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-block">
              <div className="lbl">Certifications &amp; Stack</div>
              <ul className="resume-list">
                {certs.map((c) => (
                  <li key={c.code}>
                    <div className="resume-item-head">
                      <strong>AWS Certified {c.title}</strong>
                      <span className="mono">{c.code}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="resume-stack">{stack.map((s) => s.name).join(' · ')}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

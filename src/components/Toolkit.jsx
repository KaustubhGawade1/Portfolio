import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { certs, profile, stack, stackCategories } from '../data.js';

const grid = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const up = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Toolkit({ selectedSkill, onSelectSkill, onInspectProjectByTitle }) {
  const [category, setCategory] = useState('all');

  const filteredStack = useMemo(() => {
    if (category === 'all') return stack;
    return stack.filter((item) => item.category === category);
  }, [category]);

  const activeSkillObj = useMemo(
    () => stack.find((item) => item.name === selectedSkill) || null,
    [selectedSkill]
  );

  return (
    <section id="toolkit">
      <div className="wrap">
        <div className="head-row">
          <div className="head">
            <div>
              <h2>The Toolkit</h2>
              <p>Filter by domain or click any technology to see where it is deployed.</p>
            </div>
          </div>

          <div className="segmented" role="tablist" aria-label="Filter toolkit skills">
            {stackCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={category === cat.id ? 'is-active' : ''}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="bento"
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          <motion.div className="tile stack" variants={up}>
            <div className="top">
              <span className="lbl">Interactive Stack</span>
              <span className="mono">{filteredStack.length} tools</span>
            </div>

            <div className="chips">
              {filteredStack.map((item) => {
                const isSelected = selectedSkill === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={`chip-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => onSelectSkill(isSelected ? null : item.name)}
                    aria-pressed={isSelected}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div className="stack-context" aria-live="polite">
              {activeSkillObj ? (
                <div className="stack-context-inner">
                  <span className="lbl">Applied in</span>
                  <div className="context-links">
                    {activeSkillObj.usedIn.map((projectName) => (
                      <button
                        key={projectName}
                        type="button"
                        className="context-jump"
                        onClick={() => onInspectProjectByTitle(projectName)}
                      >
                        {projectName} ↗
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <span className="stack-hint">Select any skill above to inspect its matching project architecture.</span>
              )}
            </div>
          </motion.div>

          <motion.div className="tile status" variants={up}>
            <div className="top">
              <span className="lbl">Academic Standing</span>
              <span className="mono">2023–27</span>
            </div>
            <div>
              <div className="live">B.Tech CS &amp; Business Systems</div>
              <div className="big tabular-nums">
                {profile.cgpa}
                <small> cgpa</small>
              </div>
            </div>
          </motion.div>

          {certs.map((c) => (
            <motion.a
              key={c.title}
              className="tile win"
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={up}
            >
              <div className="top">
                <span className="lbl">Certified · {c.code}</span>
                <span aria-hidden="true">↗</span>
              </div>
              <div>
                <h3>{c.title}</h3>
                <small>{c.issuer}</small>
              </div>
            </motion.a>
          ))}

          <motion.div className="tile focus" variants={up}>
            <div className="top">
              <span className="lbl">Engineering Focus</span>
              <span className="mono">Backend · Cloud · AI</span>
            </div>
            <div>
              <p>{profile.focus}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

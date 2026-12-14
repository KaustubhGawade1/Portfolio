import { useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { projectCategories, projects } from '../data.js';

const Arrow = ({ onClick, label }) => (
  <button
    type="button"
    className="arrow"
    onClick={onClick}
    aria-label={label}
    title="Inspect architecture"
  >
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 11 11 3M5 3h6v6" />
    </svg>
  </button>
);

function Card({ p, isHighlighted, onInspect }) {
  const ref = useRef(null);
  const active = useInView(ref, { margin: '-35% 0px -35% 0px' });

  return (
    <motion.article
      ref={ref}
      className={`card ${isHighlighted ? 'is-highlighted' : ''}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="tint"
        style={{ background: `linear-gradient(140deg, ${p.tint}, #fff 75%)` }}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.6 }}
      />

      <div className="row">
        <div>
          <span className="kicker">{p.kicker}</span>
          <h3>{p.title}</h3>
        </div>
        <Arrow onClick={() => onInspect(p)} label={`Inspect architecture for ${p.title}`} />
      </div>

      <div>
        <p>{p.summary}</p>
        <div className="tags">{p.tags.join(' · ')}</div>

        <div className="links card-actions">
          <button type="button" className="inspect-btn" onClick={() => onInspect(p)}>
            {p.id === 'assetflow'
              ? 'Architecture & MCP explorer'
              : p.id === 'samadhan-setu'
              ? 'Architecture & priority simulator'
              : 'Inspect architecture'}
          </button>

          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer">
              Live demo ↗
            </a>
          )}
          {p.href && (
            <a href={p.href} target="_blank" rel="noopener noreferrer">
              Source code ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Works({ selectedSkill, onClearSkill, onSelectProject }) {
  const [category, setCategory] = useState('all');

  const filteredProjects = useMemo(() => {
    if (category === 'all') return projects;
    return projects.filter((p) => p.category === category);
  }, [category]);

  return (
    <section id="work">
      <div className="wrap">
        <div className="works-head">
          <div>
            <h2>Selected Works</h2>
            <p className="works-sub">
              Click any project to explore service topology, MCP tools, or live architecture details.
            </p>
          </div>
          <span className="tabular-nums">
            {String(filteredProjects.length).padStart(2, '0')} projects
          </span>
        </div>

        <div className="works-controls">
          <div className="segmented" role="tablist" aria-label="Filter projects">
            {projectCategories.map((cat) => (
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

          {selectedSkill && (
            <button type="button" className="skill-filter-clear" onClick={onClearSkill}>
              Highlighting: {selectedSkill} ✕
            </button>
          )}
        </div>

        <div className="cards">
          {filteredProjects.map((p) => {
            const matchesSkill = selectedSkill
              ? p.tags.some((tag) => tag.toLowerCase().includes(selectedSkill.toLowerCase())) ||
                p.text.toLowerCase().includes(selectedSkill.toLowerCase())
              : false;

            return (
              <Card
                key={p.id}
                p={p}
                isHighlighted={matchesSkill}
                onInspect={onSelectProject}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects } from '../data.js';

const Arrow = ({ href }) => (
  <a className="arrow" href={href} target="_blank" rel="noopener" aria-label="Open project">
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 11 11 3M5 3h6v6" /></svg>
  </a>
);

function Card({ p }) {
  const ref = useRef(null);
  const active = useInView(ref, { margin: '-35% 0px -35% 0px' });
  const main = p.live || p.href;
  return (
    <motion.article ref={ref} className="card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <motion.span className="tint" style={{ background: `linear-gradient(140deg, ${p.tint}, #fff 75%)` }} animate={{ opacity: active ? 1 : 0 }} transition={{ duration: 0.7 }} />
      <div className="row"><div><span className="pill">{p.pill}</span><h3>{p.title}</h3></div>{main && <Arrow href={main} />}</div>
      <div>
        <p>{p.text}</p>
        <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        {(p.live || p.href) && (
          <div className="links">
            {p.live && <a href={p.live} target="_blank" rel="noopener">Live demo ↗</a>}
            {p.href && <a href={p.href} target="_blank" rel="noopener">Source code ↗</a>}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Works() {
  return (
    <section id="work"><div className="wrap">
      <div className="works-head"><h2>Selected Works</h2><span>{String(projects.length).padStart(2, '0')} projects</span></div>
      <div className="cards">{projects.map((p) => <Card key={p.title} p={p} />)}</div>
    </div></section>
  );
}

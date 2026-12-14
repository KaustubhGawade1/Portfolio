import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { journey } from '../data.js';

function Item({ item, i, n, p, expanded, onToggle }) {
  const a = (i / n) * 0.85;
  const b = a + 0.2;
  const opacity = useTransform(p, [a, b], [0.22, 1]);
  const y = useTransform(p, [a, b], [24, 0]);
  const [on, setOn] = useState(false);

  useMotionValueEvent(p, 'change', (v) => setOn(v > a + 0.02));

  return (
    <motion.li className={on ? 'on' : ''} style={{ opacity, y }}>
      <time>{item.time}</time>
      <div className="tl-card">
        <button
          type="button"
          className="tl-trigger"
          onClick={onToggle}
          aria-expanded={expanded}
        >
          <div className="tl-head">
            <div>
              <h3>{item.title}</h3>
              <div className="role">{item.role}</div>
            </div>
            <span className="tl-toggle" aria-hidden="true">
              {expanded ? 'Hide details −' : 'Details +'}
            </span>
          </div>
          <p>{item.text}</p>
        </button>

        {expanded && (
          <div className="tl-expanded">
            <ul>
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <div className="tl-meta">
              {item.tags.join(' · ')}
            </div>
          </div>
        )}
      </div>
    </motion.li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [expandedId, setExpandedId] = useState(journey[0].id);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 55%'],
  });
  const spring = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.4,
  });
  const done = useMotionValue(1);
  const p = reduce ? done : spring;

  return (
    <section id="journey">
      <div className="wrap">
        <div className="head">
          <div>
            <h2>The Journey</h2>
            <p>Click any milestone to expand engineering deliverables and key outcomes.</p>
          </div>
        </div>

        <div className="tl" ref={ref}>
          <motion.span
            className="prog"
            style={{ scaleY: p, originY: 0, height: 'calc(100% - 16px)' }}
          />
          <ul className="tl-list">
            {journey.map((it, i) => (
              <Item
                key={it.id}
                item={it}
                i={i}
                n={journey.length}
                p={p}
                expanded={expandedId === it.id}
                onToggle={() => setExpandedId(expandedId === it.id ? null : it.id)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

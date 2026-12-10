import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { journey } from '../data.js';

function Item({ item, i, n, p }) {
  const a = (i / n) * 0.85, b = a + 0.2;
  const opacity = useTransform(p, [a, b], [0.12, 1]);
  const y = useTransform(p, [a, b], [28, 0]);
  const [on, setOn] = useState(false);
  useMotionValueEvent(p, 'change', (v) => setOn(v > a + 0.02));
  return (
    <motion.li className={on ? 'on' : ''} style={{ opacity, y }}>
      <time>{item.time}</time>
      <div><h3>{item.title}</h3><div className="role">{item.role}</div><p>{item.text}</p></div>
    </motion.li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const spring = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });
  const done = useMotionValue(1);
  const p = reduce ? done : spring;
  return (
    <section id="journey"><div className="wrap">
      <div className="head"><div><h2>The Journey</h2><p>From first scripts to cloud-ready services.</p></div></div>
      <div className="tl" ref={ref}>
        <motion.span className="prog" style={{ scaleY: p, originY: 0, height: 'calc(100% - 16px)' }} />
        <ul>{journey.map((it, i) => <Item key={it.title} item={it} i={i} n={journey.length} p={p} />)}</ul>
      </div>
    </div></section>
  );
}

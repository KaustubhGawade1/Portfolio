import { motion } from 'framer-motion';
import { profile, stack, certs } from '../data.js';
const grid = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const up = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
export default function Toolkit() {
  return (
    <section id="toolkit"><div className="wrap">
      <div className="head"><div><h2>The Toolkit</h2><p>The tools and experience I use to build reliable software.</p></div></div>
      <motion.div className="bento" variants={grid} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        <motion.div className="tile stack" variants={up}>
          <div className="top"><span className="lbl">Stack</span><span className="mono">&lt;/&gt;</span></div>
          <div className="chips">{stack.map((s) => <span key={s}>{s}</span>)}</div>
        </motion.div>
        <motion.div className="tile status" variants={up}>
          <div className="top"><span className="lbl">Status</span></div>
          <div><div className="live"><i className="dot" />Available for work</div>
          <div className="big">{profile.cgpa}<small> cgpa</small></div></div>
        </motion.div>
        {certs.map((c) => (
          <motion.a key={c.title} className="tile win" href={c.url} target="_blank" rel="noopener" variants={up}>
            <div className="top"><span className="lbl">Certified</span><span>↗</span></div>
            <div><h3>{c.title}</h3><small>AWS Certified · Verify on Credly</small></div>
          </motion.a>
        ))}
        <motion.div className="tile focus" variants={up}>
          <div className="top"><span className="lbl">Focus</span></div>
          <div><p>{profile.focus}</p><span className="lbl">Backend | Cloud | AI</span></div>
        </motion.div>
      </motion.div>
    </div></section>
  );
}

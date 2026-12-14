import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      className="scroll-hairline"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export function HeroScrollStage({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <div ref={ref} className={className} style={{ position: 'relative', width: '100%' }}>
      <motion.div style={{ y, scale, opacity, willChange: 'transform, opacity' }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollSectionBar({ title, num }) {
  return (
    <div className="sec-bar-wrap">
      <div className="sec-bar">
        <motion.span
          className="sec-bar-title"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE }}
        >
          {title}
        </motion.span>
        <motion.span
          className="sec-bar-num"
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE }}
        >
          {num}
        </motion.span>
      </div>
      <motion.div
        className="sec-bar-rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.58, ease: EASE }}
      />
    </div>
  );
}

export function ScrollRevealBlock({ children, delay = 0, y = 24, className = '', style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({ children, className = '', onClick, style }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <div ref={ref} className={`parallax-frame ${className}`.trim()} onClick={onClick} style={style}>
      <motion.div className="parallax-frame__inner" style={{ y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollTickerBand({ items = [], dark = true }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-16%']);

  return (
    <div ref={ref} className={`ticker-band ${dark ? 'ticker-band--dark' : 'ticker-band--light'}`} aria-hidden="true">
      <motion.div className="ticker-track" style={{ x, willChange: 'transform' }}>
        {items.concat(items).map((label, idx) => (
          <span key={`${label}-${idx}`} className="ticker-item">
            {label}
            <span className="ticker-sep">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const springCfg = { damping: 28, stiffness: 140, mass: 1.5 };

export default function TiltedCard({
  imageSrc,
  altText,
  tag,
  title,
  subtitle,
  aspect = '4 / 5',
  rotateAmplitude = 10,
  scaleOnHover = 1.03,
  onClick,
}) {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), springCfg);
  const rotateY = useSpring(useMotionValue(0), springCfg);
  const scale = useSpring(1, springCfg);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const ox = e.clientX - rect.left - rect.width / 2;
    const oy = e.clientY - rect.top - rect.height / 2;
    rotateX.set((oy / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((ox / (rect.width / 2)) * rotateAmplitude);
  };

  const handleEnter = () => {
    setHovered(true);
    scale.set(scaleOnHover);
  };

  const handleLeave = () => {
    setHovered(false);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      className="rb-tilted-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        perspective: 900,
        cursor: onClick ? 'zoom-in' : 'default',
      }}
    >
      <motion.div
        className="rb-tilted-inner"
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="rb-tilted-media" style={{ aspectRatio: aspect }}>
          <img src={imageSrc} alt={altText} loading="lazy" />
          <div className="rb-tilted-index" data-active={hovered}>
            {tag}
          </div>
        </div>
        <div className="rb-tilted-meta">
          <div className="rb-tilted-title">{title}</div>
          {subtitle && <div className="rb-tilted-sub">{subtitle}</div>}
        </div>
      </motion.div>
    </motion.article>
  );
}

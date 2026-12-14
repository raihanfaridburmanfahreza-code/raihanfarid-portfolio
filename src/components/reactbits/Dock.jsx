import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

function DockItem({ item, mouseX, baseSize = 44, magnification = 64, distance = 120 }) {
  const ref = useRef(null);
  const dist = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - rect.x - rect.width / 2;
  });
  const sizeSync = useTransform(dist, [-distance, 0, distance], [baseSize, magnification, baseSize]);
  const size = useSpring(sizeSync, { mass: 0.15, stiffness: 180, damping: 14 });

  return (
    <motion.button
      ref={ref}
      type="button"
      className="rb-dock-item"
      style={{ width: size, height: size }}
      onClick={item.onClick}
      aria-label={item.label}
      title={item.label}
    >
      <span className="rb-dock-icon">{item.icon}</span>
      <span className="rb-dock-tooltip">{item.label}</span>
    </motion.button>
  );
}

export default function Dock({ items = [] }) {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav className="rb-dock-wrap" aria-label="Quick section dock">
      <div
        className="rb-dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {items.map((item) => (
          <DockItem key={item.label} item={item} mouseX={mouseX} />
        ))}
      </div>
    </nav>
  );
}

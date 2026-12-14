import { motion } from 'framer-motion';

export default function BlurText({
  text = '',
  className = '',
  delay = 70,
  direction = 'top',
}) {
  const words = text.split(' ');
  const yOffset = direction === 'top' ? -14 : 14;

  return (
    <p className={className} style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.28em' }}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ filter: 'blur(8px)', opacity: 0, y: yOffset }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.48,
            delay: (idx * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

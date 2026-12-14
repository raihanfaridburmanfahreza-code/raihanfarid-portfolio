import { motion } from 'framer-motion';

export default function SplitText({
  text = '',
  className = '',
  delay = 35,
  duration = 0.55,
  as: Tag = 'div',
}) {
  const words = text.split(' ');

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.26em' }}>
          {word.split('').map((char, cIdx) => {
            const index = words.slice(0, wIdx).join('').length + cIdx;
            return (
              <motion.span
                key={`${char}-${cIdx}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration,
                  delay: (index * delay) / 1000,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ display: 'inline-block', willChange: 'transform, opacity' }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

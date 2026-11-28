'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  readonly value: number;
  readonly max?: number;
  readonly size?: number;
  readonly animated?: boolean;
}

/** [Motion] Stars that pop in sequence; supports fractional values (e.g. 4,7). */
export function StarRating({ value, max = 5, size = 16, animated = true }: StarRatingProps) {
  return (
    <span role="img" aria-label={`${value.toLocaleString('pt-BR')} de ${max} estrelas`} className="inline-flex gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <motion.span
            key={i}
            className="relative inline-block"
            style={{ width: size, height: size }}
            initial={animated ? { scale: 0, rotate: -45 } : false}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: i * 0.08 }}
          >
            <Star size={size} strokeWidth={0} className="absolute fill-gold/25" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} strokeWidth={0} className="fill-gold" />
            </span>
          </motion.span>
        );
      })}
    </span>
  );
}

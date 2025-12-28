import { motion } from 'motion/react';

export function ScannerBar() {
  return (
    <div 
      className="relative w-full overflow-hidden"
      style={{
        height: '4px',
        backgroundColor: 'var(--color-inactive)',
        borderRadius: 'var(--radius-full)'
      }}
    >
      <motion.div
        className="absolute h-full"
        style={{ 
          background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
          width: '30%',
          borderRadius: 'var(--radius-full)',
          boxShadow: 'var(--glow-orange)'
        }}
        animate={{
          x: ['-100%', '400%']
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
    </div>
  );
}

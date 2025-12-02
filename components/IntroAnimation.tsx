import React from 'react';
import { motion } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-gw-green text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.8, duration: 0.8, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      <div className="relative z-10 text-center px-4">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          GreetWell Group
        </motion.h1>
        
        <motion.div
          className="h-1 bg-gw-gold mx-auto mt-4 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
        />

        <motion.p
          className="mt-6 text-lg md:text-xl font-light text-gw-cream/80 tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          From India’s Farms To The World
        </motion.p>
      </div>

      {/* Decorative animated background elements */}
      <motion.div
        className="absolute inset-0 z-0 opacity-10"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 4, ease: "linear" }}
        style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')",
        }}
      />
    </motion.div>
  );
};

export default IntroAnimation;
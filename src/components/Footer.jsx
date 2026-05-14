import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer className="relative py-16 sm:py-20 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark to-[#0a0a0a]" />
      <div className="absolute inset-0 ethiopian-pattern opacity-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Couple image */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gold/20">
            <img
              src="/images/couple-3.png"
              alt="Solomon & Malik"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
          </div>

          {/* Monogram */}
          <motion.div
            className="font-cursive text-4xl sm:text-5xl gold-gradient"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            S & M
          </motion.div>

          <div className="w-16 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <p className="font-heading text-ivory/40 text-sm tracking-[0.15em]">
            Saturday, June 15, 2026
          </p>
          <p className="font-heading text-ivory/30 text-xs tracking-[0.15em]">
            Friendship Park · Addis Ababa, Ethiopia
          </p>

          <div className="pt-6">
            <p className="font-cursive text-sage/60 text-xl">With Love</p>
          </div>

          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

          <p className="font-body text-ivory/20 text-xs tracking-wider">
            Made with love for Solomon Zelalem & Malik
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

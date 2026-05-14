import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function FloralCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 110C10 110 15 80 30 60C45 40 70 25 110 10" stroke="#D4AF37" strokeWidth="0.5" opacity="0.6" />
      <path d="M5 100C5 100 20 75 35 58C50 41 72 30 105 18" stroke="#D4AF37" strokeWidth="0.3" opacity="0.4" />
      <circle cx="30" cy="60" r="4" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
      <circle cx="60" cy="35" r="3" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.4" />
      <circle cx="85" cy="22" r="2.5" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.3" />
      <path d="M25 75C30 70 32 65 30 60C28 65 26 70 25 75Z" fill="#9CAF88" opacity="0.3" />
      <path d="M55 42C60 38 62 33 60 28C58 33 56 38 55 42Z" fill="#9CAF88" opacity="0.25" />
      <path d="M20 85L22 80L25 78" stroke="#D4AF37" strokeWidth="0.3" opacity="0.4" />
      <path d="M45 50L50 45L55 42" stroke="#D4AF37" strokeWidth="0.3" opacity="0.3" />
    </svg>
  );
}

function WaxSeal() {
  return (
    <motion.div
      className="relative w-16 h-16 mx-auto"
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold via-gold-light to-gold shadow-lg shadow-gold/20" />
      <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-gold to-[#C4A030] flex items-center justify-center">
        <span className="font-cursive text-dark text-lg font-bold">S&M</span>
      </div>
      <div className="absolute -inset-1 rounded-full border border-gold/20" />
    </motion.div>
  );
}

function EthiopianCross() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" className="opacity-30">
      <path d="M15 2L18 12L28 15L18 18L15 28L12 18L2 15L12 12Z" stroke="#D4AF37" strokeWidth="0.5" />
      <circle cx="15" cy="15" r="3" stroke="#D4AF37" strokeWidth="0.3" />
    </svg>
  );
}

export default function HeroCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/couple-1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/80 via-dark/50 to-dark/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />
        <div className="absolute inset-0 ethiopian-pattern opacity-20" />
      </div>

      {/* Light leak effects */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px]"
        animate={{ opacity: [0.3, 0.6, 0.3], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-80 h-80 bg-sage/5 rounded-full blur-[80px]"
        animate={{ opacity: [0.2, 0.5, 0.2], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* The Invitation Card */}
      <motion.div
        className="relative z-20 w-full max-w-[420px] mx-auto"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Outer card glow */}
        <div className="absolute -inset-4 bg-gradient-to-b from-gold/10 via-transparent to-gold/5 rounded-[2rem] blur-xl" />

        {/* Card body */}
        <div className="relative rounded-2xl overflow-hidden card-shadow">
          {/* Gold border frame */}
          <div className="absolute inset-0 rounded-2xl border border-gold/20 z-10 pointer-events-none" />
          <div className="absolute inset-[6px] rounded-xl border border-gold/10 z-10 pointer-events-none" />

          {/* Paper texture background */}
          <div className="relative bg-gradient-to-b from-[#1a1815] via-[#151310] to-[#121010] paper-texture p-8 sm:p-10">

            {/* Floral corners */}
            <FloralCorner className="absolute top-2 left-2 w-20 h-20 opacity-60" />
            <FloralCorner className="absolute top-2 right-2 w-20 h-20 opacity-60 -scale-x-100" />
            <FloralCorner className="absolute bottom-2 left-2 w-20 h-20 opacity-60 -scale-y-100" />
            <FloralCorner className="absolute bottom-2 right-2 w-20 h-20 opacity-60 scale-x-[-1] scale-y-[-1]" />

            <div className="text-center space-y-6 relative z-10">
              {/* Top ornament */}
              <motion.div
                className="flex justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <EthiopianCross />
              </motion.div>

              {/* Together with families */}
              <motion.p
                className="font-heading text-ivory/50 text-xs tracking-[0.3em] uppercase"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                Together with their families
              </motion.p>

              {/* Couple names */}
              <div className="space-y-2 py-4">
                <motion.h1
                  className="font-cursive text-5xl sm:text-6xl gold-gradient leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 1, ease: 'easeOut' }}
                >
                  Solomon Zelalem
                </motion.h1>
                <motion.div
                  className="flex items-center justify-center gap-4 py-2"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 1.8, duration: 0.8 }}
                >
                  <span className="h-[0.5px] w-12 bg-gradient-to-r from-transparent to-gold/40" />
                  <span className="font-heading text-gold/70 text-lg italic">&</span>
                  <span className="h-[0.5px] w-12 bg-gradient-to-l from-transparent to-gold/40" />
                </motion.div>
                <motion.h1
                  className="font-cursive text-5xl sm:text-6xl gold-gradient leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2, duration: 1, ease: 'easeOut' }}
                >
                  Malik
                </motion.h1>
              </div>

              {/* Invitation text */}
              <motion.p
                className="font-heading text-ivory/60 text-sm sm:text-base leading-relaxed tracking-wide italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.3, duration: 0.8 }}
              >
                Invite you to celebrate their wedding
              </motion.p>

              {/* Divider */}
              <motion.div
                className="w-32 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
              />

              {/* Date section */}
              <motion.div
                className="space-y-3 py-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.7, duration: 0.8 }}
              >
                <p className="font-heading text-xs tracking-[0.4em] uppercase text-ivory/40">Save the Date</p>
                <div className="flex items-center justify-center gap-4">
                  <div className="text-center">
                    <p className="font-heading text-gold text-2xl font-light">Saturday</p>
                  </div>
                  <div className="w-[0.5px] h-10 bg-gold/20" />
                  <div className="text-center">
                    <p className="font-heading text-gold text-4xl font-light leading-none">15</p>
                    <p className="font-heading text-ivory/50 text-xs tracking-[0.2em]">JUNE</p>
                  </div>
                  <div className="w-[0.5px] h-10 bg-gold/20" />
                  <div className="text-center">
                    <p className="font-heading text-gold text-2xl font-light">2026</p>
                  </div>
                </div>
                <p className="font-heading text-ivory/40 text-xs tracking-[0.2em]">
                  Friendship Park · Addis Ababa
                </p>
              </motion.div>

              {/* Wax seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3, duration: 0.8, type: 'spring' }}
              >
                <WaxSeal />
              </motion.div>

              {/* Open invitation button */}
              <AnimatePresence>
                {!isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.3, duration: 0.8 }}
                  >
                    <motion.button
                      onClick={() => {
                        setIsOpen(true);
                        setTimeout(() => {
                          document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
                        }, 300);
                      }}
                      className="group relative mt-2 px-8 py-3 font-heading text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full overflow-hidden transition-all duration-500 hover:border-gold/60 animate-pulse-gold"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="relative z-10">Open Invitation</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-gold/10 via-gold/20 to-gold/10"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.6 }}
                      />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>

              {isOpen && (
                <motion.p
                  className="font-cursive text-sage text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  With Love
                </motion.p>
              )}
            </div>
          </div>
        </div>

        {/* Card bottom shadow */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-gold/5 blur-2xl rounded-full" />
      </motion.div>
    </section>
  );
}

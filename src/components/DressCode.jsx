import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const colorCards = [
  {
    name: 'Black',
    hex: '#111111',
    description: 'Timeless sophistication',
    gradient: 'from-[#222] to-[#111]',
  },
  {
    name: 'Sage Green',
    hex: '#9CAF88',
    description: 'Natural elegance',
    gradient: 'from-[#9CAF88] to-[#7A8F6A]',
  },
];


function FabricCard({ color, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 40, rotate: index % 2 === 0 ? -3 : 3 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-gold/10 bg-dark-card">
        {/* Fabric swatch */}
        <div className={`aspect-[3/4] bg-gradient-to-br ${color.gradient} relative`}>
          {/* Fabric texture overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h1v1H0zm2 0h1v1H2zm4 0h1v1H6zm1 1h1v1H7zM0 2h1v1H0zm3 0h1v1H3zm4 0h1v1H7zM1 3h1v1H1zm3 0h1v1H4zm4 0h1v1H8zM0 4h1v1H0zm2 0h1v1H2zm5 0h1v1H7zM1 5h1v1H1zm3 0h1v1H4zM0 6h1v1H0zm2 0h1v1H2zm4 0h1v1H6zm1 7h1v1H7z' fill='%23ffffff' fill-opacity='0.15'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />

          {/* Floating shimmer */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
        </div>

        {/* Info */}
        <div className="p-6 text-center">
          <div
            className="w-8 h-8 rounded-full mx-auto mb-3 border border-gold/20"
            style={{ backgroundColor: color.hex }}
          />
          <h4 className="font-heading text-xl text-ivory/90 mb-1">{color.name}</h4>
          <p className="font-body text-ivory/40 text-xs tracking-wider">{color.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function DressCode() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="dresscode" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.04)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">The Attire</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            Dress Code
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-8" />
          <p className="font-heading text-ivory/60 text-lg sm:text-xl italic max-w-lg mx-auto">
            We would be very happy if you wear Black & Sage Green
          </p>
        </motion.div>

        {/* Dress code inspiration image */}
        <motion.div
          className="relative max-w-sm mx-auto mb-16 sm:mb-20 group"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute -inset-3 bg-gradient-to-br from-gold/10 to-sage/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gold/15">
            <img
              src="/images/couple-2.png"
              alt="Dress code inspiration — elegant black attire"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
              <p className="font-cursive text-gold text-2xl">Style Inspiration</p>
              <p className="font-heading text-ivory/50 text-sm mt-1 tracking-wider">Elegance in Black</p>
            </div>
          </div>
        </motion.div>

        {/* Color swatches as fabric cards */}
        <div className="grid grid-cols-2 gap-6 sm:gap-8 max-w-md mx-auto mb-16 sm:mb-20">
          {colorCards.map((color, i) => (
            <FabricCard key={color.name} color={color} index={i} />
          ))}
        </div>

        {/* Decorative bottom element */}
        <div className="text-center">
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-gold/10"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-4 h-4 rounded-full bg-dark border border-ivory/20" />
            <span className="font-heading text-xs tracking-[0.2em] uppercase text-ivory/40">×</span>
            <div className="w-4 h-4 rounded-full bg-sage/60 border border-sage/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

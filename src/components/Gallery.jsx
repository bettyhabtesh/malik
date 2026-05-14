import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const images = [
  { src: '/images/couple-1.png', alt: 'Solomon & Malik — Church ceremony', span: 'row-span-2' },
  { src: '/images/couple-2.png', alt: 'Solomon & Malik — The kiss', span: '' },
  { src: '/images/couple-3.png', alt: 'Solomon & Malik — Engagement', span: '' },
  { src: '/images/couple-4.png', alt: 'Solomon & Malik — Vintage portrait', span: 'row-span-2' },
];

function GalleryImage({ image, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className={`relative group overflow-hidden rounded-xl border border-gold/10 ${image.span}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px]">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover transition-all duration-700"
          style={{
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            filter: hovered ? 'brightness(1.1)' : 'brightness(0.85)',
          }}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-dark/20 transition-opacity duration-500" />
        <div className="absolute inset-0 mix-blend-overlay bg-sage/5" />

        {/* Film grain effect */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Hover content */}
        <motion.div
          className="absolute inset-0 flex items-end p-4 sm:p-6"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center w-full">
            <p className="font-cursive text-gold text-xl">Solomon & Malik</p>
          </div>
        </motion.div>

        {/* Corner frame on hover */}
        <motion.div
          className="absolute top-3 left-3 w-8 h-8 border-t border-l border-gold/40"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-gold/40"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">Moments</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            Our Gallery
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[250px]">
          {images.map((image, index) => (
            <GalleryImage key={index} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

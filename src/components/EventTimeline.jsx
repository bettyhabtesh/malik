import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const events = [
  {
    time: '2:00 PM',
    title: 'Wedding Vows',
    description: 'An intimate and sacred exchange of vows, uniting two hearts before God, family, and friends in eternal love.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    time: '5:00 PM',
    title: 'Dinner Celebration',
    description: 'A lavish Ethiopian feast with traditional and contemporary cuisine, live music, and heartfelt toasts to the couple.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    time: '8:00 PM',
    title: 'Cake Cutting Ceremony',
    description: 'The symbolic cutting of the wedding cake — a sweet moment shared as the couple steps into their new life together.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-6 h-6">
        <path d="M2 20h20" />
        <path d="M4 20V12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8" />
        <path d="M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
        <path d="M12 5V2" />
        <circle cx="12" cy="2" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

function TimelineCard({ event, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 sm:gap-8"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Timeline line + icon */}
      <div className="flex flex-col items-center">
        <motion.div
          className="relative w-12 h-12 rounded-full border border-gold/30 bg-dark-card flex items-center justify-center text-gold"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.15 + 0.3, type: 'spring' }}
        >
          {event.icon}
          <div className="absolute -inset-2 rounded-full border border-gold/10" />
        </motion.div>
        {index < events.length - 1 && (
          <motion.div
            className="w-[0.5px] flex-1 bg-gradient-to-b from-gold/30 to-gold/5 mt-3"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.5 }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>

      {/* Content card */}
      <div className="flex-1 pb-14">
        <motion.div
          className="group relative p-6 sm:p-8 rounded-xl bg-dark-card/80 border border-gold/10 hover:border-gold/20 transition-all duration-500"
          whileHover={{ y: -3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
            <p className="font-heading text-gold text-xs tracking-[0.3em] uppercase mb-2">{event.time}</p>
            <h3 className="font-heading text-2xl sm:text-3xl text-ivory/90 mb-3">{event.title}</h3>
            <div className="w-12 h-[0.5px] bg-gold/20 mb-4" />
            <p className="font-body text-ivory/50 text-sm leading-relaxed">{event.description}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function EventTimeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="timeline" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img
          src="/images/couple-1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light/95 to-dark" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.04)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">The Celebration</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            Order of Events
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {events.map((event, index) => (
            <TimelineCard key={index} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

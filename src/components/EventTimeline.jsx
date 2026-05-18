import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const iconClass = 'w-7 h-7 sm:w-9 sm:h-9';

const events = [
  {
    title: "Groom's Procession",
    subtitle: "To the Bride's Home",
    description:
      'The groom and his family travel to the bride\'s home with music, blessings, and joyful celebration.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
        <path d="M5 18h14" />
        <path d="M7 16l2-7h6l2 7" />
        <path d="M9 9h6" />
        <path d="M10 9c0-2.5 1-4.5 2-5s2 2.5 2 5" />
        <path d="M3 17l-2-2M21 17l2-2" />
      </svg>
    ),
  },
  {
    title: 'Picking Up the Bride',
    subtitle: 'United & Blessed',
    description:
      'A cherished moment as the groom welcomes his bride and they are blessed before departing together.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: 'Wedding Vows',
    subtitle: 'At the Church',
    description:
      'An intimate and sacred exchange of vows before God, family, and friends in eternal love.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <path d="M4 20V10l8-6 8 6v10" />
        <path d="M4 20h16" />
        <path d="M10 20v-6h4v6" />
        <circle cx="12" cy="4" r="1" fill="currentColor" stroke="none" />
        <path d="M12 7v1" />
      </svg>
    ),
  },
  {
    title: 'Arrival at the Venue',
    subtitle: 'Friendship Park',
    description:
      'The newlyweds arrive at the celebration venue, greeted by loved ones ready to rejoice.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.5" />
        <path d="M12 12.5v2" />
      </svg>
    ),
  },
  {
    title: 'Dinner Celebration',
    subtitle: 'Feast & Toasts',
    description:
      'A lavish Ethiopian feast with traditional cuisine, live music, and heartfelt toasts to the couple.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <path d="M5 2v6" />
        <path d="M7 2v6" />
        <path d="M9 2v6" />
        <path d="M7 8v13" />
        <ellipse cx="17" cy="5" rx="2" ry="2.5" />
        <path d="M17 7.5v13.5" />
      </svg>
    ),
  },
  {
    title: 'Cake Cutting',
    subtitle: 'A Sweet Moment',
    description:
      'The symbolic cutting of the wedding cake — a sweet beginning to their new life together.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={iconClass}>
        <path d="M2 20h20" />
        <path d="M4 20V12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8" />
        <path d="M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
        <path d="M9 14h6" />
        <circle cx="12" cy="4" r="1.2" fill="currentColor" stroke="none" />
        <path d="M12 5v1.5" />
      </svg>
    ),
  },
];

function TimelineItem({ event, index, total }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      className="relative flex items-stretch gap-2.5 sm:gap-6 flex-1 sm:flex-none min-h-0"
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Icon + connector */}
      <motion.div
        className="flex flex-col items-center shrink-0"
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.08 + 0.15, type: 'spring', stiffness: 260 }}
      >
        <motion.div
          className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-gold/35 bg-dark-card flex items-center justify-center text-gold shadow-[0_0_12px_rgba(212,175,55,0.08)]"
          animate={inView ? { scale: [1, 1.08, 1] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {event.icon}
          <span className="absolute -inset-1 rounded-full border border-gold/10 pointer-events-none" />
        </motion.div>
        {index < total - 1 && (
          <div className="w-px flex-1 min-h-[6px] sm:min-h-[12px] mt-1 sm:mt-2 bg-gradient-to-b from-gold/35 via-gold/15 to-gold/5" />
        )}
      </motion.div>

      {/* Content */}
      <motion.div
        className="flex-1 min-w-0 pb-1 sm:pb-14 group"
        whileHover={{ x: 2 }}
      >
        <motion.div
          className="h-full flex flex-col justify-center sm:justify-start p-2.5 sm:p-8 rounded-lg sm:rounded-xl bg-dark-card/70 sm:bg-dark-card/80 border border-gold/10 sm:hover:border-gold/20 transition-colors duration-500"
          whileHover={{ y: -2 }}
        >
          <div className="sm:relative sm:z-10">
            <p className="font-heading text-gold/80 text-[9px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-0.5 sm:mb-2 leading-tight">
              {event.subtitle}
            </p>
            <h3 className="font-heading text-sm sm:text-3xl text-ivory/90 leading-tight sm:mb-3">
              {event.title}
            </h3>
            <motion.div
              className="hidden sm:block w-12 h-px bg-gold/20 mb-4"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 + 0.2 }}
              style={{ transformOrigin: 'left' }}
            />
            <p className="hidden sm:block font-body text-ivory/50 text-sm leading-relaxed">
              {event.description}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function EventTimeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      id="timeline"
      className="relative h-dvh sm:h-auto sm:min-h-0 flex flex-col py-4 sm:py-32 overflow-hidden"
      ref={ref}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <img
          src="/images/couple-1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07]"
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light/95 to-dark"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2 }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.04)_0%,transparent_60%)]" />

      <div className="relative z-10 flex flex-col flex-1 min-h-0 max-w-3xl mx-auto w-full px-4 sm:px-6">
        {/* Section header — compact on mobile */}
        <motion.div
          className="text-center shrink-0 mb-2 sm:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-heading text-sage text-[10px] sm:text-xs tracking-[0.35em] sm:tracking-[0.4em] uppercase mb-1 sm:mb-4">
            The Celebration
          </p>
          <h2 className="font-cursive text-3xl sm:text-5xl md:text-6xl gold-gradient mb-2 sm:mb-6 leading-none">
            Order of Events
          </h2>
          <div className="w-16 sm:w-24 h-px mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </motion.div>

        {/* Timeline — fills remaining viewport on mobile */}
        <div className="flex flex-col flex-1 min-h-0 sm:flex-none">
          {events.map((event, index) => (
            <TimelineItem
              key={event.title}
              event={event}
              index={index}
              total={events.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

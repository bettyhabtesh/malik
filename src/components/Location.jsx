import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Location() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="location" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-[#131511] to-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(156,175,136,0.06)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">The Venue</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            Where We Celebrate
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Location card */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative p-8 sm:p-10 rounded-2xl bg-dark-card/80 border border-gold/10 overflow-hidden">
              <div className="absolute inset-0 ethiopian-pattern opacity-20" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0" />

              <div className="relative z-10 space-y-6">
                {/* Arch decorative element */}
                <div className="flex justify-center mb-4">
                  <svg width="80" height="50" viewBox="0 0 80 50" fill="none" className="text-gold/30">
                    <path d="M5 50V25C5 11.2 16.2 0 30 0H50C63.8 0 75 11.2 75 25V50" stroke="currentColor" strokeWidth="0.5" />
                    <path d="M15 50V30C15 19.5 23.5 11 34 11H46C56.5 11 65 19.5 65 30V50" stroke="currentColor" strokeWidth="0.5" />
                    <path d="M25 50V35C25 28.4 30.4 23 37 23H43C49.6 23 55 28.4 55 35V50" stroke="currentColor" strokeWidth="0.3" />
                  </svg>
                </div>

                <div className="text-center space-y-4">
                  <h3 className="font-heading text-3xl sm:text-4xl text-ivory/90">Friendship Park</h3>
                  <div className="w-16 h-[0.5px] mx-auto bg-gold/30" />
                  <p className="font-heading text-ivory/50 text-lg italic">Addis Ababa, Ethiopia</p>
                </div>

                <div className="space-y-4 text-center">
                  <div className="p-4 rounded-lg bg-dark/50 border border-gold/5">
                    <p className="font-heading text-gold text-xs tracking-[0.3em] uppercase mb-1">Date</p>
                    <p className="font-heading text-ivory/80 text-lg">Saturday, June 15, 2026</p>
                  </div>
                  <div className="p-4 rounded-lg bg-dark/50 border border-gold/5">
                    <p className="font-heading text-gold text-xs tracking-[0.3em] uppercase mb-1">Time</p>
                    <p className="font-heading text-ivory/80 text-lg">2:00 PM onwards</p>
                  </div>
                </div>

                <div className="text-center pt-4">
                  <motion.a
                    href="https://www.google.com/maps/dir//bole+friendship+park/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x164b856af048dcbf:0xfdb0df4377c14338?sa=X&ved=1t:155782&ictx=111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3 font-heading text-xs tracking-[0.3em] uppercase text-gold border border-gold/30 rounded-full hover:border-gold/60 hover:bg-gold/5 transition-all duration-500"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Open in Google Maps
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gold/10 aspect-square sm:aspect-[4/3] lg:aspect-square">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d38.7578!3d9.0192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b856af048dcbf%3A0xfdb0df4377c14338!2sBole%20Friendship%20Park!5e0!3m2!1sen!2set!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'saturate(0.3) brightness(0.6) contrast(1.2) sepia(0.4) hue-rotate(60deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bole Friendship Park, Addis Ababa"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 pointer-events-none border border-gold/10 rounded-2xl" />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-dark/40 via-transparent to-dark/20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

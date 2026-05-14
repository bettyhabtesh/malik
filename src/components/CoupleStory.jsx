import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function FadeInSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function CoupleStory() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="story" className="relative py-24 sm:py-32 overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-light to-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(156,175,136,0.05)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <FadeInSection className="text-center mb-16 sm:mb-20">
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">A Love Story</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            Our Journey
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </FadeInSection>

        {/* Editorial story layout */}
        <div className="space-y-20 sm:space-y-28">
          {/* Story block 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <FadeInSection>
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-br from-gold/10 to-sage/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-gold/10">
                  <img
                    src="/images/couple-3.png"
                    alt="Solomon and Malik"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/20" />
                  <div className="absolute inset-0 mix-blend-overlay bg-sage/5" />
                </div>
                {/* Film frame overlay */}
                <div className="absolute top-3 left-3 right-3 bottom-3 border border-ivory/5 rounded-lg pointer-events-none" />
              </div>
            </FadeInSection>

            <FadeInSection delay={0.2}>
              <div className="space-y-6">
                <p className="font-cursive text-sage text-2xl">Where it began</p>
                <h3 className="font-heading text-3xl sm:text-4xl text-ivory/90 leading-snug">
                  A Story Written in the Stars
                </h3>
                <div className="w-16 h-[0.5px] bg-gold/30" />
                <p className="font-body text-ivory/50 text-sm sm:text-base leading-relaxed">
                  In the vibrant heart of Addis Ababa, two souls destined to be together found their way
                  to each other. What began as a chance encounter blossomed into a love story that would
                  span years of shared laughter, dreams, and an unbreakable bond.
                </p>
                <p className="font-body text-ivory/50 text-sm sm:text-base leading-relaxed">
                  Solomon's gentle strength and Malik's radiant warmth created a love that inspires
                  everyone around them — a love that is both deeply Ethiopian and universally timeless.
                </p>
              </div>
            </FadeInSection>
          </div>

          {/* Story block 2 — reversed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <FadeInSection delay={0.1} className="md:order-2">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-bl from-sage/10 to-gold/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-gold/10">
                  <img
                    src="/images/couple-4.png"
                    alt="Solomon and Malik together"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/20" />
                  <div className="absolute inset-0 mix-blend-overlay bg-gold/3" />
                </div>
                <div className="absolute top-3 left-3 right-3 bottom-3 border border-ivory/5 rounded-lg pointer-events-none" />
              </div>
            </FadeInSection>

            <FadeInSection delay={0.2} className="md:order-1">
              <div className="space-y-6">
                <p className="font-cursive text-sage text-2xl">The proposal</p>
                <h3 className="font-heading text-3xl sm:text-4xl text-ivory/90 leading-snug">
                  A Promise of Forever
                </h3>
                <div className="w-16 h-[0.5px] bg-gold/30" />
                <p className="font-body text-ivory/50 text-sm sm:text-base leading-relaxed">
                  Under the golden Ethiopian sky, with hearts full of love and eyes reflecting the
                  promise of a lifetime together, Solomon asked Malik the most beautiful question.
                  And with tears of joy, a new chapter began.
                </p>
                <p className="font-body text-ivory/50 text-sm sm:text-base leading-relaxed">
                  Now, they invite you to witness the celebration of their union — a day where two
                  families become one, and love is honored in its most sacred form.
                </p>
              </div>
            </FadeInSection>
          </div>

          {/* Quote */}
          <FadeInSection className="text-center py-8">
            <div className="max-w-lg mx-auto">
              <svg className="w-8 h-8 mx-auto mb-6 text-gold/30" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
              </svg>
              <p className="font-heading text-xl sm:text-2xl text-ivory/70 italic leading-relaxed">
                Two souls, one journey. Our love is our greatest adventure,
                and this celebration is just the beginning.
              </p>
              <p className="font-cursive text-gold text-xl mt-6">Solomon & Malik</p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

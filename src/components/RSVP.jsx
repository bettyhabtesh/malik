import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function RSVP() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    attending: '',
    guests: '1',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass =
    'w-full bg-dark/60 border border-gold/15 rounded-lg px-4 py-3.5 font-body text-sm text-ivory/90 placeholder:text-ivory/25 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all duration-300';

  return (
    <section id="rsvp" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img
          src="/images/couple-4.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-[#121110]/95 to-dark" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_60%)]" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-heading text-sage text-xs tracking-[0.4em] uppercase mb-4">Be Our Guest</p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl gold-gradient mb-6">
            RSVP
          </h2>
          <div className="w-24 h-[0.5px] mx-auto bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-6" />
          <p className="font-heading text-ivory/50 text-base italic">
            We would be honored by your presence
          </p>
        </motion.div>

        {!submitted ? (
          <motion.form
            onSubmit={handleSubmit}
            className="relative p-8 sm:p-10 rounded-2xl bg-dark-card/80 border border-gold/10 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute inset-0 paper-texture opacity-50" />
            <div className="absolute top-0 left-0 right-0 h-[0.5px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            <div className="relative z-10 space-y-6">
              {/* Full Name */}
              <div>
                <label className="block font-heading text-xs tracking-[0.2em] uppercase text-ivory/40 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-heading text-xs tracking-[0.2em] uppercase text-ivory/40 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+251 ..."
                  className={inputClass}
                />
              </div>

              {/* Attending */}
              <div>
                <label className="block font-heading text-xs tracking-[0.2em] uppercase text-ivory/40 mb-3">
                  Will You Attend?
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Joyfully Accept', 'Regretfully Decline'].map((option) => (
                    <motion.button
                      key={option}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, attending: option }))}
                      className={`p-3.5 rounded-lg border text-sm font-heading tracking-wide transition-all duration-300 ${
                        form.attending === option
                          ? 'border-gold/50 bg-gold/10 text-gold'
                          : 'border-gold/10 bg-dark/40 text-ivory/50 hover:border-gold/25'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Number of guests */}
              <div>
                <label className="block font-heading text-xs tracking-[0.2em] uppercase text-ivory/40 mb-2">
                  Number of Guests
                </label>
                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n} className="bg-dark text-ivory">
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block font-heading text-xs tracking-[0.2em] uppercase text-ivory/40 mb-2">
                  Message for the Couple
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share your warm wishes..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full relative py-4 rounded-lg font-heading text-sm tracking-[0.25em] uppercase overflow-hidden transition-all duration-500 bg-gradient-to-r from-gold/20 via-gold/30 to-gold/20 border border-gold/30 text-gold hover:border-gold/50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Send RSVP</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />
              </motion.button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            className="text-center p-10 sm:p-14 rounded-2xl bg-dark-card/80 border border-gold/10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-gold/50 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
            >
              <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <h3 className="font-cursive text-3xl gold-gradient mb-4">Thank You!</h3>
            <p className="font-heading text-ivory/60 text-lg italic">
              Your response has been received with love
            </p>
            <p className="font-body text-ivory/40 text-sm mt-3">
              We look forward to celebrating with you
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

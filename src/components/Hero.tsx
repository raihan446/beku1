import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, BookOpen, Coffee, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/bekuData';
import { BEKU_EASE, KannadaStamp } from './MotionPrimitives';

interface HeroProps {
  onNavigate: (href: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Gentle parallax image shift on scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-20 flex items-center overflow-hidden"
    >
      {/* Delicate Kannada editorial watermark in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 top-24 lg:top-20 font-kannada text-[11rem] sm:text-[15rem] lg:text-[20rem] leading-none text-[#B85D3B]/[0.035] font-semibold"
      >
        ಬೇಕೂ
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Copy */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-7 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: BEKU_EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DA] border border-[#DCD3C4] text-xs font-medium tracking-wider uppercase text-[#4A5D4E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4A5D4E]" />
              3rd Phase, JP Nagar · Bengaluru
            </span>
            <KannadaStamp label="ಬೇಕೂ · Where Stories Steep" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: BEKU_EASE }}
            className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] xl:text-[4rem] font-medium leading-[1.08] tracking-[-0.01em] text-[#2B2520]"
          >
            A quiet haven for{' '}
            <span className="italic text-[#B85D3B]">specialty coffee</span>,
            gourmet comfort food, and your next favorite story.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: BEKU_EASE }}
            className="text-base sm:text-lg text-[#6E655D] leading-relaxed max-w-xl font-normal"
          >
            Tucked in the leafy lanes of JP Nagar 3rd Phase, Beku brings together
            an artisanal bakery, a cozy cafe, and a curated independent
            bookstore.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: BEKU_EASE }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={() => onNavigate('#menu')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#B85D3B] text-[#F7F3EB] px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-[#2B2520] transition-all duration-300 shadow-beku cursor-pointer"
            >
              <span>Explore the Menu</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#ambience')}
              className="inline-flex items-center gap-2 rounded-full bg-transparent border border-[#DCD3C4] text-[#2B2520] px-7 py-3.5 text-sm font-medium tracking-wide hover:border-[#B85D3B] hover:text-[#B85D3B] hover:bg-[#EFE8DA]/50 transition-all duration-300 cursor-pointer"
            >
              <span>Browse the Space</span>
            </button>
          </motion.div>

          {/* Subtle Editorial Rule & Quick Meta */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: BEKU_EASE }}
            className="pt-6 border-t border-[#DCD3C4]/80 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#6E655D]"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-base text-[#2B2520]">Open Daily</span>
              <span>·</span>
              <span>Closes 11:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-base text-[#2B2520]">Avg. Stay</span>
              <span>·</span>
              <span>45 mins – 2.5 hrs</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Architectural Arch Frame with Parallax & Floating Badges */}
        <div className="lg:col-span-6 xl:col-span-5 relative flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: BEKU_EASE }}
            className="relative w-full max-w-[440px]"
          >
            {/* Decorative thin outer arch hairline */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 arch-frame border border-[#B85D3B]/25 pointer-events-none"
            />

            {/* Main Arch Image */}
            <div className="relative arch-frame overflow-hidden bg-[#EFE8DA] aspect-[4/5] shadow-beku-lg border border-[#DCD3C4]">
              <motion.img
                style={{ y: imageY }}
                src={IMAGES.heroArch}
                alt="Freshly poured specialty coffee and warm pastries at Beku"
                className="w-full h-[114%] -top-[7%] relative object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B2520]/35 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Arch Caption */}
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#F7F3EB]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] opacity-85">
                    Where Culinary Delights &amp;
                  </p>
                  <p className="font-serif text-xl italic">
                    Literary Treasures Meet
                  </p>
                </div>
                <span className="font-kannada text-sm opacity-85">ಬೇಕೂ</span>
              </div>
            </div>

            {/* Floating Badge 1: Top Left */}
            <motion.div
              style={{ y: badgeY }}
              className="hidden sm:flex items-center gap-2.5 absolute -left-8 top-14 bg-[#F7F3EB]/95 backdrop-blur-md border border-[#DCD3C4] px-4 py-2.5 rounded-full shadow-beku"
            >
              <span className="w-7 h-7 rounded-full bg-[#B85D3B]/15 text-[#B85D3B] flex items-center justify-center">
                <Coffee className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-medium text-[#2B2520]">
                Specialty Coffee &amp; Bakery
              </span>
            </motion.div>

            {/* Floating Badge 2: Middle Right */}
            <motion.div
              style={{ y: badgeY }}
              className="hidden sm:flex items-center gap-2.5 absolute -right-5 top-1/2 bg-[#F7F3EB]/95 backdrop-blur-md border border-[#DCD3C4] px-4 py-2.5 rounded-full shadow-beku"
            >
              <span className="w-7 h-7 rounded-full bg-[#4A5D4E]/15 text-[#4A5D4E] flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-medium text-[#2B2520]">
                Independent Bookstore
              </span>
            </motion.div>

            {/* Floating Badge 3: Bottom Left */}
            <div className="flex items-center gap-2 absolute left-3 sm:-left-6 -bottom-4 bg-[#EFE8DA] border border-[#DCD3C4] px-4 py-2 rounded-full shadow-beku">
              <Sparkles className="w-3.5 h-3.5 text-[#B85D3B]" />
              <span className="text-xs font-medium text-[#2B2520]">
                Avg. Spend ₹400–₹1,400
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

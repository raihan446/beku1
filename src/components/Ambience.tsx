import { useState } from 'react';
import { Eye } from 'lucide-react';
import { AMBIENCE_CORNERS } from '../data/bekuData';
import { FadeUp, KannadaStamp } from './MotionPrimitives';

export function Ambience() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="ambience" className="py-20 lg:py-28 border-t border-[#DCD3C4]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12">
          <FadeUp className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.22em] text-[#4A5D4E] font-semibold">
                Corners Made to Linger
              </span>
              <KannadaStamp label="ಬೇಕೂ" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2520]">
              The Bookstore &amp;{' '}
              <span className="italic text-[#B85D3B]">Ambience</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6E655D] leading-relaxed">
              Whether you drop in for a quick espresso or lose yourself in a
              paperback, every corner at Beku is designed for unhurried ease.
            </p>
          </FadeUp>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {AMBIENCE_CORNERS.map((corner, index) => {
            const isRevealed = activeId === corner.id;
            return (
              <FadeUp
                key={corner.id}
                delay={index * 0.1}
                className={corner.spanClass}
              >
                <article
                  onMouseEnter={() => setActiveId(corner.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onClick={() =>
                    setActiveId((prev) => (prev === corner.id ? null : corner.id))
                  }
                  className="group relative w-full h-full rounded-3xl overflow-hidden bg-[#EFE8DA] border border-[#DCD3C4] shadow-beku cursor-pointer"
                >
                  <img
                    src={corner.image}
                    alt={corner.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isRevealed
                        ? 'bg-gradient-to-t from-[#2B2520]/90 via-[#2B2520]/45 to-[#2B2520]/15'
                        : 'bg-gradient-to-t from-[#2B2520]/80 via-[#2B2520]/25 to-transparent'
                    }`}
                  />

                  {/* Top Corner Pill */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EB]/85 backdrop-blur-sm text-[11px] font-medium text-[#2B2520]">
                    <Eye className="w-3 h-3 text-[#B85D3B]" />
                    <span className="hidden sm:inline">Hover to sense</span>
                    <span className="sm:hidden">Tap for details</span>
                  </div>

                  {/* Content & Interactive Hover Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-[#F7F3EB]">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFE8DA]/85 mb-1">
                      {corner.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                      {corner.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#EFE8DA]/90 italic font-serif">
                      {corner.sensoryNote}
                    </p>

                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isRevealed
                          ? 'grid-rows-[1fr] opacity-100 mt-3'
                          : 'grid-rows-[0fr] opacity-0 mt-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-3'
                      }`}
                    >
                      <p className="overflow-hidden text-xs sm:text-sm text-[#F7F3EB]/90 leading-relaxed border-t border-[#F7F3EB]/20 pt-3">
                        {corner.detail}
                      </p>
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

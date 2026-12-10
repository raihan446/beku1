import { BookMarked, Coffee, Trees } from 'lucide-react';
import { IMAGES } from '../data/bekuData';
import { FadeUp, KannadaStamp } from './MotionPrimitives';

const HIGHLIGHTS = [
  {
    icon: Coffee,
    title: 'Specialty Roasts & Bakes',
    description:
      'Small-batch Chikmagalur pours paired with 48-hour sourdough and warm, flaky viennoiserie.',
  },
  {
    icon: BookMarked,
    title: 'Curated Independent Books',
    description:
      'Handpicked fiction, Indian literature in translation, design monographs, and quiet reading nooks.',
  },
  {
    icon: Trees,
    title: 'Lush Greenery & Ample Parking',
    description:
      'Sunlit terracotta corners framed by living foliage and stress-free parking in JP Nagar 3rd Phase.',
  },
];

export function About() {
  return (
    <section
      id="our-story"
      className="py-20 lg:py-28 border-t border-[#DCD3C4]/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Storytelling */}
          <div className="lg:col-span-6 space-y-7">
            <FadeUp>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs uppercase tracking-[0.22em] text-[#B85D3B] font-semibold">
                  Our Story
                </span>
                <KannadaStamp label="ಬೇಕೂ" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2520] leading-[1.12]">
                The Spirit of <span className="italic text-[#B85D3B]">Beku</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-base sm:text-lg text-[#2B2520]/90 leading-relaxed font-serif italic border-l-2 border-[#B85D3B] pl-5">
                “Beku is a charming haven where culinary delights and literary
                treasures meet. Combining the warmth of a cafe and bakery with
                the quiet pleasure of an independent bookstore, it’s a retreat
                built for savouring a delicious meal while browsing curated
                shelves.”
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="text-sm sm:text-base text-[#6E655D] leading-relaxed">
                In Kannada, <span className="font-kannada text-[#2B2520]">ಬೇಕೂ</span>{' '}
                (<em>beku</em>) means <em>to want</em> or <em>to desire</em>—a
                gentle nod to the simple, unhurried things we crave: the aroma of
                freshly baked sourdough, a sunlit table beneath terracotta arches,
                and a book that makes you lose track of an afternoon.
              </p>
            </FadeUp>

            {/* 3 Minimalist Highlights */}
            <div className="pt-4 space-y-5">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FadeUp key={item.title} delay={0.2 + idx * 0.08}>
                    <div className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-full bg-[#EFE8DA] border border-[#DCD3C4] flex items-center justify-center shrink-0 text-[#4A5D4E] group-hover:bg-[#4A5D4E] group-hover:text-[#F7F3EB] transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-[#2B2520]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#6E655D] leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>

          {/* Right Column: Overlapping Editorial Photo Cards */}
          <div className="lg:col-span-6 relative">
            <FadeUp delay={0.15}>
              <div className="relative max-w-lg mx-auto lg:ml-auto pb-12 sm:pb-16">
                {/* Primary Arch Card */}
                <div className="arch-frame overflow-hidden bg-[#EFE8DA] border border-[#DCD3C4] shadow-beku-lg w-[82%] ml-auto aspect-[4/5]">
                  <img
                    src={IMAGES.aboutCafe}
                    alt="Warm terracotta and plant-filled cafe interior at Beku"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>

                {/* Secondary Overlapping Bookmark Card */}
                <div className="absolute left-0 bottom-0 w-[56%] sm:w-[52%] rounded-2xl overflow-hidden bg-[#F7F3EB] p-2.5 border border-[#DCD3C4] shadow-beku-lg">
                  <div className="arch-frame-sm overflow-hidden aspect-[4/4.3] bg-[#EFE8DA]">
                    <img
                      src={IMAGES.aboutBooks}
                      alt="Curated independent bookstore shelves at Beku"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-center justify-between text-xs text-[#6E655D]">
                    <span className="font-serif italic text-sm text-[#2B2520]">
                      Curated Shelves
                    </span>
                    <span className="font-kannada text-[#B85D3B]">ಬೇಕೂ</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

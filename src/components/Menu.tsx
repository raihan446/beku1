import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES, type MenuCategoryId } from '../data/bekuData';
import { BEKU_EASE, FadeUp, KannadaStamp } from './MotionPrimitives';

export function Menu() {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>('coffee');

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeTab) ?? MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="py-20 lg:py-28 bg-[#EFE8DA]/65 border-t border-[#DCD3C4]/80 relative"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#B85D3B] font-semibold">
              From the Bar &amp; Bakehouse
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2520]">
            The Daily <span className="italic text-[#B85D3B]">Menu</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6E655D] leading-relaxed">
            Thoughtfully sourced ingredients, unhurried fermentation, and
            small-batch roasts—crafted for slow mornings and lingering
            afternoons. Avg. spend ₹400–₹1,400 per guest.
          </p>
          <div className="mt-4">
            <KannadaStamp label="ಬೇಕೂ · Savour Slowly" />
          </div>
        </FadeUp>

        {/* Tabbed Category Filter with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`menu-panel-${category.id}`}
                id={`menu-tab-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'text-[#F7F3EB]'
                    : 'text-[#2B2520]/80 hover:text-[#B85D3B] bg-[#F7F3EB]/70 border border-[#DCD3C4]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="beku-menu-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B85D3B] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Card Container */}
        <div className="bg-[#F7F3EB] border border-[#DCD3C4] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-beku">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              role="tabpanel"
              id={`menu-panel-${activeCategory.id}`}
              aria-labelledby={`menu-tab-${activeCategory.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: BEKU_EASE }}
            >
              {/* Category Subtitle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-8 border-b border-[#DCD3C4]">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2520]">
                    {activeCategory.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E655D] mt-1">
                    {activeCategory.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-[#6E655D] shrink-0">
                  <span className="inline-flex items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded border border-[#4A5D4E]/40 text-[#4A5D4E] font-semibold">
                      V
                    </span>
                    Vegetarian
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded border border-[#B85D3B]/40 text-[#B85D3B] font-semibold">
                      GF
                    </span>
                    Gluten-Free
                  </span>
                </div>
              </div>

              {/* Two-Column Editorial Menu Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
                {activeCategory.items.map((item) => (
                  <div
                    key={item.id}
                    className="group p-3 -mx-3 rounded-xl hover:bg-[#EFE8DA]/60 transition-colors duration-300"
                  >
                    <div className="flex items-baseline w-full">
                      <h4 className="font-serif text-xl font-semibold text-[#2B2520] group-hover:text-[#B85D3B] transition-colors">
                        {item.name}
                      </h4>
                      <span className="menu-leader" aria-hidden="true" />
                      <span className="font-sans text-sm font-semibold text-[#2B2520] shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <p className="text-xs sm:text-sm text-[#6E655D] leading-relaxed">
                        {item.tastingNotes}
                      </p>
                      <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                              tag === 'V'
                                ? 'border-[#4A5D4E]/40 text-[#4A5D4E] bg-[#4A5D4E]/5'
                                : 'border-[#B85D3B]/40 text-[#B85D3B] bg-[#B85D3B]/5'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Editorial Note */}
          <div className="mt-10 pt-6 border-t border-[#DCD3C4]/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E655D]">
            <span>
              All prices in INR · Inform our baristas &amp; kitchen of any nut or dairy allergies.
            </span>
            <span className="font-serif italic text-sm text-[#2B2520]">
              Kitchen closes at 10:30 PM · Cafe open until 11:00 PM
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

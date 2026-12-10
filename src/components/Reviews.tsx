import { Quote, Star } from 'lucide-react';
import { REVIEWS } from '../data/bekuData';
import { FadeUp, KannadaStamp } from './MotionPrimitives';

const AGGREGATE_RATINGS = [
  { platform: 'Justdial', score: '4.6★', detail: '2,280+ votes' },
  { platform: 'Zomato', score: '4.1★', detail: 'Dining & Bakery' },
  { platform: 'Google', score: 'Highly Rated', detail: 'JP Nagar 3rd Phase' },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      className="py-20 lg:py-28 bg-[#EFE8DA]/65 border-t border-[#DCD3C4]/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#B85D3B] font-semibold">
              Community Love
            </span>
            <KannadaStamp label="ಬೇಕೂ" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2520]">
            Notes from Our <span className="italic text-[#B85D3B]">Guests</span>
          </h2>
        </FadeUp>

        {/* Aggregate Rating Badge Bar */}
        <FadeUp delay={0.1} className="mb-12">
          <div className="max-w-3xl mx-auto rounded-2xl bg-[#F7F3EB] border border-[#DCD3C4] px-6 py-4 shadow-beku flex flex-wrap items-center justify-center gap-y-3 gap-x-6 sm:gap-x-10">
            {AGGREGATE_RATINGS.map((item, idx) => (
              <div key={item.platform} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#B85D3B]/12 text-[#B85D3B] flex items-center justify-center">
                  <Star className="w-4 h-4 fill-[#B85D3B]" />
                </div>
                <div className="text-left">
                  <p className="text-xs sm:text-sm font-semibold text-[#2B2520]">
                    {item.score} on {item.platform}
                  </p>
                  <p className="text-[11px] text-[#6E655D]">{item.detail}</p>
                </div>
                {idx < AGGREGATE_RATINGS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-6 w-[1px] bg-[#DCD3C4] ml-6"
                  />
                )}
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Library Index Card Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS.map((review, index) => (
            <FadeUp key={review.id} delay={0.12 + index * 0.08}>
              <article className="h-full flex flex-col justify-between rounded-2xl bg-[#F7F3EB] border border-[#DCD3C4] p-7 shadow-beku hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden">
                {/* Library index card top rule */}
                <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#B85D3B]/30">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#4A5D4E] font-semibold">
                    {review.tag}
                  </span>
                  <span className="text-xs font-semibold text-[#B85D3B]">
                    {review.rating}
                  </span>
                </div>

                <div className="flex-1">
                  <Quote className="w-6 h-6 text-[#B85D3B]/35 mb-3" />
                  <p className="font-serif text-xl sm:text-[1.35rem] leading-relaxed text-[#2B2520]">
                    “{review.quote}”
                  </p>
                </div>

                {/* Index card footer */}
                <div className="mt-7 pt-4 border-t border-dashed border-[#DCD3C4] flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#2B2520]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#6E655D]">{review.source}</p>
                  </div>
                  <span className="text-[11px] text-[#6E655D] italic">
                    {review.dateNote}
                  </span>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

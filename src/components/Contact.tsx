import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Lock,
  MapPin,
  MousePointerClick,
  Phone,
} from 'lucide-react';
import { FadeUp, KannadaStamp } from './MotionPrimitives';

interface FormState {
  name: string;
  phone: string;
  guests: string;
  dateTime: string;
  preference: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  guests: '2 Guests',
  dateTime: '',
  preference: 'Quiet Bookstore Nook',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isMapInteractive, setIsMapInteractive] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[+\d\s-]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!form.dateTime.trim()) {
      nextErrors.dateTime = 'Select your preferred date & time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const mapsDirectionUrl =
    'https://www.google.com/maps/search/?api=1&query=542%2C+9th+Cross+Rd%2C+3rd+Phase%2C+J.+P.+Nagar%2C+Bengaluru%2C+Karnataka+560078';

  const mapsEmbedUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=77.5875%2C12.9055%2C77.6005%2C12.9150&layer=mapnik&marker=12.9102%2C77.5940';

  return (
    <section id="visit-us" className="py-20 lg:py-28 border-t border-[#DCD3C4]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#B85D3B] font-semibold">
              Contact, Hours &amp; Location
            </span>
            <KannadaStamp label="ಬೇಕೂ" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#2B2520]">
            Come Say <span className="italic text-[#B85D3B]">Hello</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Details + Reservation Form */}
          <div className="lg:col-span-6 space-y-8">
            <FadeUp className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#EFE8DA]/65 border border-[#DCD3C4] rounded-3xl p-6 sm:p-8">
              <div className="space-y-1.5 sm:col-span-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B85D3B] font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Address</span>
                </div>
                <p className="text-sm sm:text-base text-[#2B2520] leading-relaxed">
                  542, 9th Cross Rd, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka
                  560078
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B85D3B] font-semibold">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </div>
                <a
                  href="tel:+919008798842"
                  className="inline-block text-sm sm:text-base font-medium text-[#2B2520] hover:text-[#B85D3B] transition-colors"
                >
                  +91 90087 98842
                </a>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#B85D3B] font-semibold">
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </div>
                <a
                  href="https://www.instagram.com/beku.blr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-[#2B2520] hover:text-[#B85D3B] transition-colors"
                >
                  <span>@beku.blr</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>

              <div className="space-y-1.5 sm:col-span-2 pt-2 border-t border-[#DCD3C4]">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#4A5D4E] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Hours</span>
                </div>
                <p className="text-sm text-[#2B2520]">
                  Open Daily · Closes 11:00 PM{' '}
                  <span className="text-[#6E655D]">
                    (Kitchen closes at 10:30 PM)
                  </span>
                </p>
              </div>
            </FadeUp>

            {/* Table / Reading Nook Reservation Form */}
            <FadeUp delay={0.1}>
              <div
                id="reserve"
                className="bg-[#F7F3EB] border border-[#DCD3C4] rounded-3xl p-6 sm:p-8 shadow-beku"
              >
                <div className="mb-5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2B2520]">
                    Reserve a Table or Reading Nook
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E655D] mt-1">
                    Planning a quiet reading afternoon or a weekend brunch? Let us
                    hold a sunny spot for you.
                  </p>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#4A5D4E]/10 border border-[#4A5D4E]/30 p-6 text-center space-y-3"
                  >
                    <CheckCircle2 className="w-9 h-9 text-[#4A5D4E] mx-auto" />
                    <h4 className="font-serif text-2xl text-[#2B2520]">
                      We’ve noted your request, {form.name}
                    </h4>
                    <p className="text-sm text-[#6E655D]">
                      A spot for <strong>{form.guests}</strong> ({form.preference})
                      has been requested. For immediate confirmation, call us at{' '}
                      <a
                        href="tel:+919008798842"
                        className="text-[#B85D3B] underline"
                      >
                        +91 90087 98842
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                      className="mt-2 inline-flex items-center justify-center rounded-full border border-[#DCD3C4] px-5 py-2 text-xs font-medium text-[#2B2520] hover:border-[#B85D3B] cursor-pointer"
                    >
                      Make another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-xs font-medium text-[#2B2520] mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="e.g. Ananya Rao"
                          className="w-full rounded-xl bg-[#EFE8DA]/50 border border-[#DCD3C4] px-3.5 py-2.5 text-sm text-[#2B2520] placeholder:text-[#6E655D]/60 focus:outline-none focus:border-[#B85D3B]"
                        />
                        {errors.name && (
                          <p className="text-xs text-[#B85D3B] mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-xs font-medium text-[#2B2520] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone)
                              setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl bg-[#EFE8DA]/50 border border-[#DCD3C4] px-3.5 py-2.5 text-sm text-[#2B2520] placeholder:text-[#6E655D]/60 focus:outline-none focus:border-[#B85D3B]"
                        />
                        {errors.phone && (
                          <p className="text-xs text-[#B85D3B] mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-guests"
                          className="block text-xs font-medium text-[#2B2520] mb-1.5"
                        >
                          Party Size
                        </label>
                        <select
                          id="res-guests"
                          value={form.guests}
                          onChange={(e) =>
                            setForm({ ...form, guests: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#EFE8DA]/50 border border-[#DCD3C4] px-3.5 py-2.5 text-sm text-[#2B2520] focus:outline-none focus:border-[#B85D3B]"
                        >
                          <option>1 Guest (Solo Reading)</option>
                          <option>2 Guests</option>
                          <option>3–4 Guests</option>
                          <option>5+ Guests</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="res-datetime"
                          className="block text-xs font-medium text-[#2B2520] mb-1.5"
                        >
                          Preferred Date &amp; Time *
                        </label>
                        <input
                          id="res-datetime"
                          type="datetime-local"
                          value={form.dateTime}
                          onChange={(e) => {
                            setForm({ ...form, dateTime: e.target.value });
                            if (errors.dateTime)
                              setErrors({ ...errors, dateTime: undefined });
                          }}
                          className="w-full rounded-xl bg-[#EFE8DA]/50 border border-[#DCD3C4] px-3.5 py-2.5 text-sm text-[#2B2520] focus:outline-none focus:border-[#B85D3B]"
                        />
                        {errors.dateTime && (
                          <p className="text-xs text-[#B85D3B] mt-1">
                            {errors.dateTime}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-pref"
                        className="block text-xs font-medium text-[#2B2520] mb-1.5"
                      >
                        Seating Preference
                      </label>
                      <select
                        id="res-pref"
                        value={form.preference}
                        onChange={(e) =>
                          setForm({ ...form, preference: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#EFE8DA]/50 border border-[#DCD3C4] px-3.5 py-2.5 text-sm text-[#2B2520] focus:outline-none focus:border-[#B85D3B]"
                      >
                        <option>Quiet Bookstore Nook</option>
                        <option>Greenery Courtyard</option>
                        <option>Near the Bakehouse Bar</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#B85D3B] text-[#F7F3EB] py-3.5 text-sm font-medium tracking-wide hover:bg-[#2B2520] transition-colors duration-300 shadow-sm cursor-pointer"
                    >
                      Request Table Reservation
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Warm-toned Embedded Map Card */}
          <div className="lg:col-span-6">
            <FadeUp delay={0.15}>
              <div className="rounded-3xl bg-[#EFE8DA] border border-[#DCD3C4] p-4 sm:p-5 shadow-beku-lg">
                <div
                  onMouseLeave={() => setIsMapInteractive(false)}
                  className="relative rounded-2xl overflow-hidden border border-[#DCD3C4] bg-[#F7F3EB] aspect-[4/3] sm:aspect-[16/13]"
                >
                  <iframe
                    title="Map to Beku — 542, 9th Cross Rd, 3rd Phase, J. P. Nagar, Bengaluru"
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className={`w-full h-full border-0 beku-map-filter transition-opacity duration-300 ${
                      isMapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  />
                  {/* Subtle warm alabaster tint overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#F7F3EB]/10 mix-blend-multiply"
                  />

                  {/* Scroll-safe map interaction overlay */}
                  {!isMapInteractive ? (
                    <button
                      type="button"
                      onClick={() => setIsMapInteractive(true)}
                      aria-label="Click to interact with map"
                      className="absolute inset-0 z-10 flex items-end justify-end p-4 bg-transparent cursor-pointer group"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EB]/95 backdrop-blur-sm border border-[#DCD3C4] px-4 py-2 text-xs font-medium text-[#2B2520] shadow-beku group-hover:border-[#B85D3B] group-hover:text-[#B85D3B] transition-colors">
                        <MousePointerClick className="w-3.5 h-3.5 text-[#B85D3B]" />
                        <span>Click to interact with map</span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsMapInteractive(false)}
                      aria-label="Lock map scrolling"
                      className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#2B2520]/90 backdrop-blur-sm text-[#F7F3EB] px-3.5 py-1.5 text-xs font-medium shadow-sm hover:bg-[#B85D3B] transition-colors cursor-pointer"
                    >
                      <Lock className="w-3 h-3" />
                      <span>Lock map</span>
                    </button>
                  )}
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2 pb-1">
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#2B2520]">
                      Beku — JP Nagar 3rd Phase
                    </p>
                    <p className="text-xs text-[#6E655D]">
                      Ample street &amp; dedicated parking available nearby
                    </p>
                  </div>

                  <a
                    href={mapsDirectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2B2520] text-[#F7F3EB] px-6 py-3 text-xs sm:text-sm font-medium hover:bg-[#B85D3B] transition-colors duration-300 shrink-0"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

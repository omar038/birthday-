import { motion } from 'motion/react';
import { Play, ArrowDown, Check } from 'lucide-react';
import { BirthdayConfig } from '../types/birthday';
import { CinemaImage } from './CinemaImage';
import {
  ScratchBirthdayGarland,
  ScratchCornerStars,
  AnimatedBirthdayCandles,
  FloatingHeroBalloons
} from './ScratchArtDecor';
import { BirthdayCountdown } from './BirthdayCountdown';

interface ActOneHeroProps {
  config: BirthdayConfig;
  ticketTorn: boolean;
  onTearTicket: () => void;
  onContinueToActTwo: () => void;
}

export function ActOneHero({
  config,
  ticketTorn,
  onTearTicket,
  onContinueToActTwo
}: ActOneHeroProps) {
  return (
    <section
      id="act-1"
      className="relative pb-16 md:pb-24 border-b border-[rgba(78,230,176,0.16)] overflow-hidden"
    >
      {/* Manar's Glowing Treehouse Drawing as Subtle Artistic Background */}
      {config.drawingBgPrimary && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={config.drawingBgPrimary}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.26] mix-blend-screen scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090B10]/82 via-[#090B10]/68 to-[#090B10]" />
        </div>
      )}

      {/* Floating festive balloons on hero edges */}
      <FloatingHeroBalloons />

      {/* Hand-drawn Scratch-Art Festive Birthday Bunting */}
      <div className="relative z-10 mb-6 md:mb-10">
        <ScratchBirthdayGarland />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Typographic & Start Card Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 relative">
            <ScratchCornerStars className="hidden lg:block absolute -top-6 -left-4 opacity-70 animate-twinkle" />

            <div>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5 text-xs md:text-sm text-[#9EB0AA]">
                  <span className="text-[#4EE6B0]">{config.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-timecode text-[#E7DF86]">12 / 12</span>
                </div>

                {/* Animated Flickering Birthday Candles */}
                <AnimatedBirthdayCandles className="pt-3" />
              </div>

              <h1
                className="font-editorial text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.2] text-[#F2F6F4] mb-6"
                style={{ textWrap: 'balance' }}
              >
                {config.heroTitle}
              </h1>

              <p className="text-base md:text-lg leading-[1.95] text-[#D7E2DE] max-w-xl mb-10">
                {config.heroSubtitle}
              </p>
            </div>

            {/* Clean Personal Start Card */}
            <div className="mt-auto">
              <div className="border border-[rgba(78,230,176,0.3)] bg-[#12151E]/95 overflow-hidden">
                <div className="h-[2px] w-full scratch-glow-line" />
                <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  <div className="sm:col-span-8 p-6 flex flex-col justify-between">
                    <div className="mb-3">
                      <p className="font-editorial text-2xl font-bold text-[#F2F6F4]">
                        شغّلي الأغنية وابدئي
                      </p>
                      <p className="text-sm text-[#9EB0AA] mt-1.5">{config.ticketSubtitle}</p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#9EB0AA] pt-3 border-t border-[rgba(242,246,244,0.1)]">
                      <span>{config.petName}</span>
                      <span aria-hidden="true">·</span>
                      <span>من ١/٧/٢٠٢٥ لحد العمر كله</span>
                    </div>
                  </div>

                  {/* Action Side */}
                  <div className="sm:col-span-4 border-t sm:border-t-0 sm:border-r border-dashed border-[rgba(78,230,176,0.3)] bg-[#161B26] p-5 flex flex-col items-center justify-center text-center gap-3">
                    {!ticketTorn ? (
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={onTearTicket}
                        className="w-full min-h-[48px] px-4 py-3 bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] text-sm font-bold transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7DF86]"
                      >
                        <Play className="w-4 h-4 shrink-0 fill-current" strokeWidth={2} />
                        <span className="whitespace-nowrap">ابدئي الاحتفال</span>
                      </motion.button>
                    ) : (
                      <div className="w-full flex flex-col items-center gap-3">
                        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4EE6B0]">
                          <Check className="w-4 h-4" strokeWidth={2.3} />
                          <span>يلا بينا</span>
                        </div>
                        <button
                          type="button"
                          onClick={onContinueToActTwo}
                          className="w-full min-h-[44px] px-4 py-2 border border-[rgba(78,230,176,0.4)] hover:border-[#4EE6B0] text-[#F2F6F4] text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>انزلي للألعاب</span>
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Showcase of Manar's Own Glowing Scratch-Art Artwork */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[360px] lg:min-h-[520px] lg:h-full overflow-hidden border border-[rgba(78,230,176,0.28)] bg-[#0A0C12] p-3 flex flex-col">
              <div className="relative flex-1 overflow-hidden bg-black">
                <CinemaImage
                  src={config.heroImage}
                  alt="رسمتك المضيئة"
                  fallbackTitle={config.recipientName}
                  monochrome={false}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-7 flex items-end justify-between gap-4">
                  <p className="font-editorial text-lg md:text-xl text-[#E7DF86]">
                    رسوماتك
                  </p>
                  <span className="font-timecode text-xs text-[#4EE6B0] border-t border-[#4EE6B0] pt-1.5 shrink-0">
                    12 · 12
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Countdown to December 12 */}
        <div className="mt-10">
          <BirthdayCountdown />
        </div>

        {/* Clean Milestone Strip below hero */}
        <div className="mt-8 pt-6 border-t border-[rgba(78,230,176,0.16)] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-[#9EB0AA] mb-1">أول يوم قابلتك (في الشغل)</p>
            <p className="font-timecode text-base md:text-lg text-[#4EE6B0]">{config.metDateLabel}</p>
          </div>
          <div>
            <p className="text-xs text-[#9EB0AA] mb-1">عيد ميلادك</p>
            <p className="font-editorial text-lg text-[#E7DF86]">{config.dateLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

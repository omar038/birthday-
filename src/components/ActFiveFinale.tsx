import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Heart } from 'lucide-react';
import { BirthdayConfig } from '../types/birthday';
import { ScratchCornerStars, ScratchStarDivider } from './ScratchArtDecor';

interface ActFiveFinaleProps {
  config: BirthdayConfig;
  envelopeOpened: boolean;
  onOpenEnvelope: () => void;
}

export function ActFiveFinale({
  config,
  envelopeOpened,
  onOpenEnvelope
}: ActFiveFinaleProps) {
  return (
    <section id="act-5" className="relative py-16 md:py-24 overflow-hidden">
      {config.drawingBgSecondary && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={config.drawingBgSecondary}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.22] mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090B10] via-[#090B10]/74 to-[#090B10]" />
        </div>
      )}

      <div className="max-w-[1000px] mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2
            className="font-editorial text-3xl md:text-5xl font-bold text-[#F2F6F4] mb-3"
            style={{ textWrap: 'balance' }}
          >
            رسالة ليكي
          </h2>
          {!envelopeOpened && (
            <p className="text-sm md:text-base text-[#D7E2DE]">
              دوسي على الختم عشان تفتحي الظرف
            </p>
          )}
        </div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!envelopeOpened ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="relative bg-[#121620] text-[#F2F6F4] border border-[rgba(78,230,176,0.38)] p-10 sm:p-14 md:p-20 overflow-hidden shadow-2xl"
              >
                <ScratchCornerStars className="absolute top-3 right-3 opacity-60" />

                <div
                  className="absolute top-0 inset-x-0 h-28 sm:h-36 border-b border-[rgba(78,230,176,0.28)] bg-[#192030]/80"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col items-center text-center pt-10 sm:pt-12">
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#F2F6F4] mb-8">
                    {config.letterTitle}
                  </p>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onOpenEnvelope}
                    aria-label="افتحي الظرف"
                    className="w-24 h-24 rounded-full bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] border-4 border-[#E7DF86] shadow-[0_0_32px_rgba(78,230,176,0.45)] flex flex-col items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7DF86]"
                  >
                    <span className="font-cinema-latin text-2xl font-bold leading-none">M</span>
                  </motion.button>

                  <button
                    type="button"
                    onClick={onOpenEnvelope}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#E7DF86] hover:text-[#4EE6B0] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <MailOpen className="w-4 h-4" />
                    <span>افتحي الظرف</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-[#11151F]/95 text-[#F2F6F4] border border-[rgba(78,230,176,0.34)] p-8 sm:p-12 md:p-16 shadow-2xl overflow-hidden"
              >
                <div className="h-[2px] w-full scratch-glow-line absolute top-0 inset-x-0" />

                <h3 className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4] mb-6">
                  {config.letterTitle}
                </h3>

                <p className="font-editorial text-xl md:text-2xl font-bold text-[#4EE6B0] mb-6">
                  {config.letterSalutation}
                </p>

                <div className="space-y-6 max-w-2xl">
                  {config.letterParagraphs.map((paragraph, idx) => (
                    <p
                      key={`lp-${idx}`}
                      className="font-editorial text-lg md:text-[1.35rem] leading-[2] text-[#E4ECE9]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Classical Arabic Ghazal Poem */}
                {config.poemVerses.length > 0 && (
                  <div className="mt-12 pt-10 border-t border-[rgba(78,230,176,0.22)]">
                    <div className="text-center mb-8">
                      <h4 className="font-editorial text-2xl md:text-3xl font-bold text-[#E7DF86]">
                        {config.poemTitle}
                      </h4>
                    </div>

                    <div className="bg-[#0B0E15] border border-[rgba(231,223,134,0.28)] px-5 py-8 sm:px-10 sm:py-10 space-y-5">
                      {config.poemVerses.map((verse, idx) => (
                        <div
                          key={`verse-${idx}`}
                          className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 text-center md:text-right border-b border-[rgba(242,246,244,0.06)] last:border-b-0 pb-4 last:pb-0"
                        >
                          <p className="font-editorial text-xl md:text-[1.45rem] leading-loose text-[#F2F6F4]">
                            {verse.firstHemistich}
                          </p>
                          <p className="font-editorial text-xl md:text-[1.45rem] leading-loose text-[#D7F7EC] md:text-left">
                            {verse.secondHemistich}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-12 pt-8 border-t border-[rgba(78,230,176,0.2)] flex items-end justify-between gap-6">
                  <div>
                    <p className="text-sm text-[#9EB0AA] mb-1">{config.letterClosing}</p>
                    <p className="font-editorial text-3xl font-bold text-[#E7DF86]">
                      {config.senderSignature}
                    </p>
                  </div>
                  <Heart className="w-6 h-6 text-[#F28BB2] fill-[#F28BB2] shrink-0" />
                </div>
              </motion.article>
            )}
          </AnimatePresence>

          <ScratchStarDivider />

          <div className="text-center">
            <p className="font-editorial text-2xl md:text-3xl text-[#F2F6F4]">
              كل سنة وإنتي طيبة يا منار ♥
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

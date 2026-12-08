import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, KeyRound, ArrowDown, Eye, Utensils, MessageCircleHeart, X } from 'lucide-react';
import { BirthdayConfig } from '../types/birthday';
import { CinemaImage } from './CinemaImage';
import { ScratchStarDivider } from './ScratchArtDecor';

interface ActThreeMemoriesProps {
  config: BirthdayConfig;
  flippedPolaroidIds: string[];
  revealedReasonIds: string[];
  isActFourUnlocked: boolean;
  onFlipPolaroid: (id: string) => void;
  onRevealReason: (id: string) => void;
  onRevealAllReasons: () => void;
  onUnlockCake: () => void;
}

type PolaroidFilter = 'all' | 'moments' | 'gifts' | 'ramadan';

export function ActThreeMemories({
  config,
  flippedPolaroidIds,
  revealedReasonIds,
  isActFourUnlocked,
  onFlipPolaroid,
  onRevealReason,
  onRevealAllReasons,
  onUnlockCake
}: ActThreeMemoriesProps) {
  const [currentlyFlipped, setCurrentlyFlipped] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<PolaroidFilter>('all');
  const [zoomedMessageUrl, setZoomedMessageUrl] = useState<string | null>(null);

  const togglePolaroid = (id: string) => {
    setCurrentlyFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
    onFlipPolaroid(id);
  };

  const visiblePolaroids =
    filter === 'all'
      ? config.polaroids
      : config.polaroids.filter((p) => p.category === filter);

  const readyToUnlock =
    flippedPolaroidIds.length >= Math.min(2, config.polaroids.length) &&
    revealedReasonIds.length >= Math.min(3, config.reasons.length);

  return (
    <section id="act-3" className="py-16 md:py-24 border-b border-[rgba(78,230,176,0.16)]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* First Meeting & Simple Drawings Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-7 bg-[#12151E] border border-[rgba(78,230,176,0.22)] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs text-[#9EB0AA] mb-4">
                <span className="text-[#4EE6B0]">البداية</span>
                <span aria-hidden="true">·</span>
                <span className="font-timecode text-[#E7DF86]">{config.metDateLabel}</span>
              </div>
              <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4] mb-4">
                أول يوم قابلتك فيه
              </h2>
              <p className="font-editorial text-xl leading-[1.9] text-[#D7E2DE]">
                {config.metStoryText}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#12151E] border border-[rgba(83,200,232,0.24)] p-6 flex flex-col justify-between">
            <h3 className="font-editorial text-2xl font-bold text-[#F2F6F4] mb-4">
              رسوماتك
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-[3/4] overflow-hidden border border-[rgba(78,230,176,0.25)] bg-black">
                <CinemaImage
                  src={config.drawingBgPrimary}
                  alt="رسوماتك"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden border border-[rgba(83,200,232,0.25)] bg-black">
                <CinemaImage
                  src={config.drawingBgSecondary}
                  alt="رسوماتك"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Favorite Starred Messages from Manar */}
        {config.favoriteMessages && config.favoriteMessages.length > 0 && (
          <div className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <MessageCircleHeart className="w-6 h-6 text-[#F28BB2] shrink-0" />
              <h2
                className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4]"
                style={{ textWrap: 'balance' }}
              >
                دي أكتر رسايل بحبها منك
              </h2>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {config.favoriteMessages.map((msg) => (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setZoomedMessageUrl(msg.imageUrl)}
                  className="break-inside-avoid w-full block bg-[#0E121B] border border-[rgba(242,139,178,0.28)] hover:border-[#4EE6B0] p-2.5 transition-colors cursor-pointer text-right"
                >
                  <img
                    src={msg.imageUrl}
                    alt="رسالة من منار"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto block"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <ScratchStarDivider />

        {/* Flippable Polaroid Gallery */}
        <div className="mb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2
                className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4]"
                style={{ textWrap: 'balance' }}
              >
                ذكرياتنا — اقلبي الصور
              </h2>
              <p className="text-xs text-[#9EB0AA] mt-2 tabular-nums">
                شوفتي {flippedPolaroidIds.length} من {config.polaroids.length}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#12151E] border border-[rgba(78,230,176,0.2)] self-start lg:self-auto">
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'moments', label: 'تفاصيلنا' },
                  { id: 'gifts', label: 'هدايا وزيكو' },
                  { id: 'ramadan', label: 'رمضان والفل' }
                ] as Array<{ id: PolaroidFilter; label: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#4EE6B0] text-[#090B10]'
                      : 'text-[#9EB0AA] hover:text-[#F2F6F4]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visiblePolaroids.map((photo, index) => {
              const isFlipped = Boolean(currentlyFlipped[photo.id]);
              const wasExplored = flippedPolaroidIds.includes(photo.id);
              const subtleTilt =
                index % 2 === 0
                  ? 'lg:-rotate-[0.6deg] hover:rotate-0'
                  : 'lg:rotate-[0.6deg] hover:rotate-0';

              return (
                <div
                  key={photo.id}
                  className={`polaroid-perspective h-[390px] transition-transform duration-300 ${subtleTilt}`}
                >
                  <button
                    type="button"
                    onClick={() => togglePolaroid(photo.id)}
                    aria-pressed={isFlipped}
                    className="w-full h-full text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EE6B0]"
                  >
                    <div
                      className={`polaroid-inner relative w-full h-full ${
                        isFlipped ? 'polaroid-flipped' : ''
                      }`}
                    >
                      {/* Front */}
                      <div className="polaroid-face absolute inset-0 bg-[#141822] text-[#F2F6F4] border border-[rgba(78,230,176,0.28)] p-3.5 pb-4 flex flex-col justify-between shadow-lg">
                        <div className="w-full aspect-[4/3] overflow-hidden bg-[#0A0C12] border border-[rgba(242,246,244,0.08)]">
                          <CinemaImage
                            src={photo.imageUrl}
                            alt={photo.title}
                            fallbackTitle={photo.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="pt-3.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-[11px] text-[#9EB0AA] mb-1">
                              <span className="text-[#53C8E8]">{photo.dateLabel}</span>
                              <span>{photo.location}</span>
                            </div>
                            <h3 className="font-editorial text-xl font-bold text-[#F2F6F4] leading-snug">
                              {photo.title}
                            </h3>
                          </div>

                          <div className="pt-2.5 border-t border-[rgba(242,246,244,0.1)] flex items-center justify-between text-xs text-[#9EB0AA]">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#4EE6B0]">
                              <RotateCw className="w-3.5 h-3.5" />
                              <span>اقلبي الصورة</span>
                            </span>
                            {wasExplored && <span className="text-[#E7DF86]">شوفتيها ✓</span>}
                          </div>
                        </div>
                      </div>

                      {/* Back */}
                      <div className="polaroid-face polaroid-back absolute inset-0 bg-[#0F131C] text-[#F2F6F4] p-6 flex flex-col justify-between border border-[#4EE6B0]/60">
                        <div className="flex items-center justify-between text-xs text-[#9EB0AA] pb-3 border-b border-[rgba(78,230,176,0.2)]">
                          <span className="text-[#E7DF86]">{photo.location}</span>
                          <span>{photo.dateLabel}</span>
                        </div>

                        <div className="my-auto py-3">
                          <p className="font-editorial text-xl leading-[1.85] text-[#F2F6F4]">
                            “{photo.backNote}”
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[rgba(78,230,176,0.2)] flex items-center justify-end text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#4EE6B0]">
                            <RotateCw className="w-3.5 h-3.5" />
                            <span>ارجعي للصورة</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <ScratchStarDivider />

        {/* Favorite Meals — Restaurant Names Only */}
        {config.foodMemories.length > 0 && (
          <div className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <Utensils className="w-5 h-5 text-[#E7DF86]" />
              <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4]">
                أكلاتنا المفضلة
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
              {config.foodMemories.map((meal, idx) => {
                const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                return (
                  <article
                    key={meal.id}
                    className={`${spanClass} bg-[#12151E] border border-[rgba(83,200,232,0.22)] overflow-hidden`}
                  >
                    <div className="aspect-[16/11] overflow-hidden bg-[#0A0C12]">
                      <CinemaImage
                        src={meal.imageUrl}
                        alt="أكلاتنا المفضلة"
                        fallbackTitle="أكلاتنا المفضلة"
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <ScratchStarDivider />

        {/* 12 Reasons */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2
                className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4]"
                style={{ textWrap: 'balance' }}
              >
                ١٢ حاجة بحبها فيكي
              </h2>
              <p className="text-xs text-[#9EB0AA] mt-2 tabular-nums">
                فتحتي {revealedReasonIds.length} من {config.reasons.length}
              </p>
            </div>

            {revealedReasonIds.length < config.reasons.length && (
              <button
                type="button"
                onClick={onRevealAllReasons}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[rgba(78,230,176,0.35)] hover:border-[#4EE6B0] text-xs font-semibold text-[#F2F6F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
              >
                <Eye className="w-3.5 h-3.5 text-[#4EE6B0]" />
                <span>افتحيهم كلهم</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.reasons.map((reason, idx) => {
              const isRevealed = revealedReasonIds.includes(reason.id);
              const accentBorders = [
                'border-[#4EE6B0]/70 bg-[#121D1D]',
                'border-[#53C8E8]/70 bg-[#111A22]',
                'border-[#E7DF86]/70 bg-[#1C1B15]',
                'border-[#A992F5]/70 bg-[#171422]'
              ];
              const revealedStyle = accentBorders[idx % accentBorders.length];

              return (
                <motion.button
                  key={reason.id}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onRevealReason(reason.id)}
                  aria-expanded={isRevealed}
                  className={`text-right p-6 border transition-colors duration-200 cursor-pointer flex flex-col justify-between min-h-[158px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EE6B0] ${
                    isRevealed
                      ? `${revealedStyle} text-[#F2F6F4]`
                      : 'bg-[#12151E] border-[rgba(242,246,244,0.12)] hover:border-[rgba(78,230,176,0.45)] text-[#F2F6F4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="font-editorial text-base font-bold text-[#E7DF86]">
                      {reason.number}
                    </span>
                    {!isRevealed && <span className="text-xs text-[#9EB0AA]">افتحي</span>}
                  </div>

                  {isRevealed ? (
                    <div>
                      <h3 className="font-editorial text-xl font-bold text-[#F2F6F4] mb-2">
                        {reason.title}
                      </h3>
                      <p className="text-sm leading-[1.8] text-[#D7E2DE]">{reason.body}</p>
                    </div>
                  ) : (
                    <div className="my-auto py-3">
                      <p className="font-editorial text-xl text-[#F2F6F4]/80">دوسي وشوفي</p>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Unlock Cake Gate */}
          <div className="mt-10 p-6 bg-[#12151E] border border-[rgba(78,230,176,0.28)] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <KeyRound
                className={`w-5 h-5 mt-1 shrink-0 ${
                  readyToUnlock || isActFourUnlocked ? 'text-[#4EE6B0]' : 'text-[#9EB0AA]'
                }`}
                strokeWidth={1.75}
              />
              <div>
                <p className="font-editorial text-xl font-bold text-[#F2F6F4]">
                  {isActFourUnlocked || readyToUnlock
                    ? 'تمام كده.. يلا على التورتة!'
                    : 'اقلبي صورتين وافتحي ٣ حاجات من اللي فوق'}
                </p>
                <p className="text-sm text-[#9EB0AA] mt-0.5">
                  {isActFourUnlocked || readyToUnlock
                    ? 'انزلي اطفي الشمع واتمني أمنية.'
                    : 'وبعدها التورتة هتفتحلك على طول.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onUnlockCake}
              disabled={!readyToUnlock && !isActFourUnlocked}
              className={`px-6 py-3 text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
                readyToUnlock || isActFourUnlocked
                  ? 'bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] cursor-pointer'
                  : 'bg-[#1A1F2B] text-[#9EB0AA]/50 cursor-not-allowed'
              }`}
            >
              <span>يلا على التورتة</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox for zooming into any favorite message */}
      <AnimatePresence>
        {zoomedMessageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedMessageUrl(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setZoomedMessageUrl(null)}
              aria-label="إغلاق"
              className="fixed top-5 left-5 w-11 h-11 bg-[#12151E] border border-[#4EE6B0]/50 text-[#F2F6F4] hover:text-[#4EE6B0] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomedMessageUrl}
              alt="رسالة من منار"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full object-contain border border-[rgba(78,230,176,0.35)] shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

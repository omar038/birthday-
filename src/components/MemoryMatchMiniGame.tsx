import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles, Check } from 'lucide-react';
import { PolaroidMemory } from '../types/birthday';
import { CinemaImage } from './CinemaImage';
import { cinemaAudio } from '../utils/audioEngine';

interface MemoryMatchMiniGameProps {
  polaroids: PolaroidMemory[];
  isCompleted: boolean;
  onComplete: () => void;
  onProgressChange?: (matchedPairs: number) => void;
}

interface MemoryCardItem {
  uid: string;
  pairId: string;
  label: string;
  note: string;
  imageUrl: string;
}

const PREFERRED_PAIR_CONFIG: Array<{ id: string; shortLabel: string; shortNote: string }> = [
  { id: 'pol-lantern', shortLabel: 'الفانوس', shortNote: 'الفانوس اللي جبتيهولي وعليه اسمي' },
  { id: 'pol-shell', shortLabel: 'الصدفة', shortNote: 'الصدفة اللي جبتيهالي من بورسعيد' },
  { id: 'pol-ziko', shortLabel: 'زيكو', shortNote: 'زيكو' },
  { id: 'pol-gollash', shortLabel: 'الجلاش', shortNote: 'أول صينية جلاش عملتيها في رمضان' },
  { id: 'pol-twix', shortLabel: 'الفل', shortNote: 'وردة الفل من أول ما عرفتك' },
  { id: 'pol-figs', shortLabel: 'التين', shortNote: 'التين الشوكي اللي بتحبيه' }
];

const ARABIC_NUMERALS = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١', '١٢'];

function shuffleDeck<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildMemoryDeck(polaroids: PolaroidMemory[]): MemoryCardItem[] {
  const picked: Array<{ pairId: string; label: string; note: string; imageUrl: string }> = [];

  for (const pref of PREFERRED_PAIR_CONFIG) {
    const found = polaroids.find((p) => p.id === pref.id && p.imageUrl);
    if (found) {
      picked.push({
        pairId: found.id,
        label: pref.shortLabel,
        note: pref.shortNote,
        imageUrl: found.imageUrl
      });
    }
  }

  if (picked.length < 6) {
    for (const p of polaroids) {
      if (picked.length >= 6) break;
      if (!p.imageUrl || picked.some((item) => item.pairId === p.id)) continue;
      picked.push({
        pairId: p.id,
        label: p.title.slice(0, 18),
        note: p.title,
        imageUrl: p.imageUrl
      });
    }
  }

  const doubled: MemoryCardItem[] = [];
  picked.forEach((item) => {
    doubled.push({ ...item, uid: `${item.pairId}-a` });
    doubled.push({ ...item, uid: `${item.pairId}-b` });
  });

  return shuffleDeck(doubled);
}

export function MemoryMatchMiniGame({
  polaroids,
  isCompleted,
  onComplete,
  onProgressChange
}: MemoryMatchMiniGameProps) {
  const deckSeedKey = useMemo(
    () => polaroids.map((p) => `${p.id}:${p.imageUrl}`).join('|'),
    [polaroids]
  );

  const [cards, setCards] = useState<MemoryCardItem[]>(() => buildMemoryDeck(polaroids));
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [matchBanner, setMatchBanner] = useState<string | null>(null);

  const mismatchTimerRef = useRef<number | null>(null);
  const totalPairs = Math.floor(cards.length / 2);

  useEffect(() => {
    return () => {
      if (mismatchTimerRef.current !== null) {
        window.clearTimeout(mismatchTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setCards(buildMemoryDeck(polaroids));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setIsLocked(false);
    setMatchBanner(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deckSeedKey]);

  useEffect(() => {
    onProgressChange?.(matchedPairIds.length);
  }, [matchedPairIds.length, onProgressChange]);

  const handleRestart = () => {
    if (mismatchTimerRef.current !== null) {
      window.clearTimeout(mismatchTimerRef.current);
      mismatchTimerRef.current = null;
    }
    cinemaAudio.playSoftClick();
    setCards(buildMemoryDeck(polaroids));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setIsLocked(false);
    setMatchBanner(null);
  };

  const handleCardClick = (card: MemoryCardItem) => {
    if (isLocked) return;
    if (flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    cinemaAudio.playSoftClick();
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstCard = cards.find((c) => c.uid === nextFlipped[0]);
      if (!firstCard) return;

      if (firstCard.pairId === card.pairId) {
        const nextMatched = [...matchedPairIds, card.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        setMatchBanner(`${card.label} — ${card.note}`);
        cinemaAudio.playChime();

        if (nextMatched.length >= totalPairs && totalPairs > 0) {
          onComplete();
        }
      } else {
        setIsLocked(true);
        mismatchTimerRef.current = window.setTimeout(() => {
          setFlippedUids([]);
          setIsLocked(false);
          mismatchTimerRef.current = null;
        }, 820);
      }
    }
  };

  const allMatched = totalPairs > 0 && matchedPairIds.length >= totalPairs;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Info & Live Stats Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h3
            className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4] leading-snug mb-3"
            style={{ textWrap: 'balance' }}
          >
            جمّعي الصور المتشابهة
          </h3>

          <p className="text-sm md:text-base leading-[1.85] text-[#D7E2DE]">
            اقلبي الكروت وطلّعي كل صورتين زي بعض من ذكرياتنا.
          </p>
        </div>

        {/* Clean Stats Strip */}
        <div className="bg-[#12151E]/95 border border-[rgba(83,200,232,0.24)] p-5">
          <div className="grid grid-cols-2 gap-4 pb-4 mb-4 border-b border-[rgba(242,246,244,0.1)]">
            <div>
              <p className="text-xs text-[#9EB0AA] mb-1">الصور المتطابقة</p>
              <p className="font-editorial text-3xl font-bold text-[#4EE6B0] tabular-nums">
                {matchedPairIds.length} / {totalPairs}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9EB0AA] mb-1">المحاولات</p>
              <p className="font-editorial text-3xl font-bold text-[#E7DF86] tabular-nums">
                {moves}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#9EB0AA]">
              {allMatched || isCompleted
                ? 'جمّعتيهم كلهم!'
                : 'افتحي كارتين وشوفي لو شبه بعض'}
            </span>
            <button
              type="button"
              onClick={handleRestart}
              className="px-3.5 py-2 border border-[rgba(242,246,244,0.18)] hover:border-[#53C8E8] text-xs font-semibold text-[#F2F6F4] hover:text-[#53C8E8] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>العب تاني</span>
            </button>
          </div>
        </div>

        {allMatched && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#142222] border border-[#4EE6B0]/70 p-5 flex items-start gap-3"
          >
            <Sparkles className="w-5 h-5 text-[#E7DF86] shrink-0 mt-0.5" />
            <div>
              <p className="font-editorial text-xl font-bold text-[#F2F6F4]">
                شاطرة أوي!
              </p>
              <p className="text-sm text-[#D7E2DE] mt-1">
                جمّعتي الـ {totalPairs} صور في {moves} محاولة.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* 4x3 Scratch-Art Card Grid */}
      <div className="lg:col-span-7">
        <div className="bg-[#12151E]/95 border border-[rgba(83,200,232,0.26)] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[rgba(242,246,244,0.1)]">
            <span className="text-xs font-semibold text-[#53C8E8]">
              ١٢ كارت
            </span>
            <span className="text-xs text-[#9EB0AA]">
              دوسي على الكارت عشان يتقلب
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-[560px] mx-auto">
            {cards.map((card, index) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isFaceUp = isMatched || flippedUids.includes(card.uid);

              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardClick(card)}
                  disabled={isMatched || isLocked}
                  aria-label={isFaceUp ? card.label : `كارت رقم ${index + 1}`}
                  className="polaroid-perspective aspect-[3/4] w-full text-right cursor-pointer focus:outline-none group"
                >
                  <div
                    className={`polaroid-inner relative w-full h-full ${
                      isFaceUp ? 'polaroid-flipped' : ''
                    }`}
                  >
                    {/* Card Back */}
                    <div className="polaroid-face absolute inset-0 bg-[#0B0E16] border border-[rgba(83,200,232,0.28)] group-hover:border-[#4EE6B0] transition-colors flex flex-col items-center justify-center p-2">
                      <span
                        className="absolute top-1.5 right-2 font-editorial text-xs text-[#9EB0AA]/65"
                        aria-hidden="true"
                      >
                        {ARABIC_NUMERALS[index] ?? index + 1}
                      </span>
                      <svg
                        viewBox="0 0 40 40"
                        className="w-8 h-8 sm:w-9 sm:h-9 text-[#4EE6B0]/85 group-hover:text-[#E7DF86] transition-colors"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M20 4 L22.8 17.2 L36 20 L22.8 22.8 L20 36 L17.2 22.8 L4 20 L17.2 17.2 Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                        />
                        <circle cx="20" cy="20" r="2.2" fill="#E7DF86" />
                      </svg>
                    </div>

                    {/* Card Front */}
                    <div
                      className={`polaroid-face polaroid-back absolute inset-0 border overflow-hidden flex flex-col bg-[#0D1018] ${
                        isMatched
                          ? 'border-[#4EE6B0] shadow-[0_0_16px_rgba(78,230,176,0.3)]'
                          : 'border-[#E7DF86]'
                      }`}
                    >
                      <div className="relative flex-1 overflow-hidden">
                        <CinemaImage
                          src={card.imageUrl}
                          alt={card.label}
                          monochrome={false}
                          className="w-full h-full object-cover"
                        />
                        {isMatched && (
                          <div className="absolute top-1.5 left-1.5 w-5 h-5 bg-[#4EE6B0] text-[#090B10] flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </div>
                        )}
                      </div>
                      <div className="px-1.5 py-1.5 bg-[#0B0E16]/95 border-t border-[rgba(242,246,244,0.1)] text-center">
                        <span className="font-editorial text-xs sm:text-sm font-bold text-[#F2F6F4] block truncate">
                          {card.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 min-h-[48px] flex items-center justify-center text-center">
            {matchBanner ? (
              <motion.p
                key={matchBanner}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-editorial text-lg text-[#F2F6F4] px-4 py-2 bg-[#162123] border border-[#4EE6B0]/55 w-full"
              >
                {matchBanner}
              </motion.p>
            ) : (
              <p className="text-xs text-[#9EB0AA]">
                ركّزي في مكان كل صورة
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

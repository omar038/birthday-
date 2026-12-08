import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Sparkles, PartyPopper } from 'lucide-react';
import { cinemaAudio } from '../utils/audioEngine';
import { triggerBirthdayFireworks } from './BirthdayAtmosphere';

interface BirthdayBalloonsMiniGameProps {
  isCompleted: boolean;
  onComplete: () => void;
  onProgressChange?: (poppedCount: number) => void;
}

interface FloatingBalloon {
  id: number;
  xPercent: number;
  yPercent: number;
  speed: number;
  swayOffset: number;
  color: string;
  label: string;
  wish: string;
  isGolden: boolean;
}

interface PopBurst {
  id: number;
  xPercent: number;
  yPercent: number;
  wish: string;
  color: string;
}

const TARGET_POPS = 12;

const BALLOON_THEMES = [
  { color: '#4EE6B0', label: '♥' },
  { color: '#53C8E8', label: '✦' },
  { color: '#F28BB2', label: 'قمري' },
  { color: '#A992F5', label: '★' },
  { color: '#E7DF86', label: 'منار' },
  { color: '#F5B971', label: '♥' }
];

const BIRTHDAY_WISHES = [
  'كل سنة وإنتي طيبة!',
  'عقبال ١٠٠ سنة في سعادة',
  'يا رب سنتك كلها فرح',
  'ضحكتك بالدنيا',
  'ربنا يسعدك دايماً',
  'ست الناس كلها',
  'يا رب أيامك كلها خير',
  'تستاهلي كل حاجة حلوة',
  'نورتي حياتي',
  'ربنا يحققلك كل اللي نفسك فيه',
  'دايماً مبسوطة ومرتاحة',
  'أحلى سنة عليكي يا رب!'
];

export function BirthdayBalloonsMiniGame({
  isCompleted,
  onComplete,
  onProgressChange
}: BirthdayBalloonsMiniGameProps) {
  const [balloons, setBalloons] = useState<FloatingBalloon[]>([]);
  const [bursts, setBursts] = useState<PopBurst[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [latestWish, setLatestWish] = useState<string | null>(null);

  const nextIdRef = useRef(1);
  const completedFiredRef = useRef(isCompleted);
  const burstTimersRef = useRef<number[]>([]);

  useEffect(() => {
    onProgressChange?.(poppedCount);
  }, [poppedCount, onProgressChange]);

  const spawnBalloon = (initialY?: number): FloatingBalloon => {
    const id = nextIdRef.current++;
    const isGolden = id % 5 === 0;
    const theme = isGolden
      ? { color: '#E7DF86', label: '★' }
      : BALLOON_THEMES[id % BALLOON_THEMES.length];

    return {
      id,
      xPercent: 10 + Math.random() * 80,
      yPercent: initialY ?? 108 + Math.random() * 14,
      speed: isGolden ? 0.54 : 0.35 + Math.random() * 0.25,
      swayOffset: Math.random() * Math.PI * 2,
      color: theme.color,
      label: theme.label,
      wish: BIRTHDAY_WISHES[(id - 1) % BIRTHDAY_WISHES.length],
      isGolden
    };
  };

  useEffect(() => {
    setBalloons([
      spawnBalloon(35),
      spawnBalloon(58),
      spawnBalloon(76),
      spawnBalloon(92),
      spawnBalloon(106)
    ]);

    let tick = 0;
    const loop = window.setInterval(() => {
      tick += 0.08;
      setBalloons((prev) => {
        const moved = prev
          .map((b) => ({
            ...b,
            yPercent: b.yPercent - b.speed,
            xPercent: Math.max(
              8,
              Math.min(92, b.xPercent + Math.sin(tick + b.swayOffset) * 0.22)
            )
          }))
          .filter((b) => b.yPercent > -22);

        if (moved.length < 6) {
          moved.push(spawnBalloon());
        }
        return moved;
      });
    }, 45);

    return () => {
      window.clearInterval(loop);
      burstTimersRef.current.forEach((t) => window.clearTimeout(t));
      burstTimersRef.current = [];
    };
  }, []);

  const handlePopBalloon = (balloon: FloatingBalloon) => {
    cinemaAudio.playSoftClick();
    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));

    const burstId = Date.now() + Math.random();
    setBursts((prev) => [
      ...prev,
      {
        id: burstId,
        xPercent: balloon.xPercent,
        yPercent: balloon.yPercent,
        wish: balloon.wish,
        color: balloon.color
      }
    ]);

    const timer = window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== burstId));
    }, 1150);
    burstTimersRef.current.push(timer);

    setLatestWish(balloon.wish);

    const nextCount = poppedCount + 1;
    setPoppedCount(nextCount);

    if (balloon.isGolden) {
      triggerBirthdayFireworks(2);
    }

    if (nextCount >= TARGET_POPS && !completedFiredRef.current) {
      completedFiredRef.current = true;
      cinemaAudio.playChime();
      triggerBirthdayFireworks(6);
      onComplete();
    }
  };

  const handleRestart = () => {
    cinemaAudio.playSoftClick();
    setPoppedCount(0);
    setLatestWish(null);
    completedFiredRef.current = false;
    setBalloons([
      spawnBalloon(35),
      spawnBalloon(58),
      spawnBalloon(78),
      spawnBalloon(95),
      spawnBalloon(108)
    ]);
  };

  const goalReached = poppedCount >= TARGET_POPS;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Info & Score Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div>
          <h3
            className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4] leading-snug mb-3"
            style={{ textWrap: 'balance' }}
          >
            فرقعي البالونات
          </h3>

          <p className="text-sm md:text-base leading-[1.85] text-[#D7E2DE]">
            دوسي على البالونات وهي طالعة، كل بالونة هتطلعلك منها دعوة حلوة.. والدهبي بتولّع صواريخ.
          </p>
        </div>

        {/* Score & Progress Box */}
        <div className="bg-[#12151E]/95 border border-[rgba(242,139,178,0.28)] p-5">
          <div className="flex items-end justify-between gap-4 pb-4 mb-4 border-b border-[rgba(242,246,244,0.1)]">
            <div>
              <p className="text-xs text-[#9EB0AA] mb-1">البالونات</p>
              <p className="font-editorial text-3xl font-bold text-[#F28BB2] tabular-nums">
                {poppedCount}{' '}
                <span className="text-base font-normal text-[#9EB0AA]">/ {TARGET_POPS}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="px-3.5 py-2 border border-[rgba(242,246,244,0.18)] hover:border-[#F28BB2] text-xs font-semibold text-[#F2F6F4] hover:text-[#F28BB2] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>العب تاني</span>
            </button>
          </div>

          <div className="grid grid-cols-12 gap-1 mb-3" aria-hidden="true">
            {Array.from({ length: TARGET_POPS }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2 transition-colors duration-200 ${
                  idx < poppedCount ? 'bg-[#4EE6B0]' : 'bg-[rgba(242,246,244,0.1)]'
                }`}
              />
            ))}
          </div>

          <p className="text-xs text-[#9EB0AA]">
            {goalReached || isCompleted
              ? 'خلصتي الـ ١٢ بالونة!'
              : `فاضل ${Math.max(0, TARGET_POPS - poppedCount)} بالونات.`}
          </p>
        </div>

        {goalReached && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#181626] border border-[#E7DF86]/70 p-5 flex items-start gap-3"
          >
            <PartyPopper className="w-5 h-5 text-[#E7DF86] shrink-0 mt-0.5" />
            <div>
              <p className="font-editorial text-xl font-bold text-[#F2F6F4]">
                برافو عليكي!
              </p>
              <p className="text-sm text-[#D7E2DE] mt-1">
                تقدري تكملي فرقعة براحتك أو تكملي لتحت.
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Right Interactive Floating Balloon Stage */}
      <div className="lg:col-span-7">
        <div className="bg-[#10131C]/95 border border-[rgba(242,139,178,0.28)] p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[rgba(242,246,244,0.1)]">
            <span className="text-xs font-semibold text-[#F28BB2]">
              دوسي على البالونات
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#E7DF86]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>الدهبي بتولّع صواريخ</span>
            </span>
          </div>

          <div className="relative h-[380px] sm:h-[420px] w-full overflow-hidden bg-[#080A10] border border-[rgba(242,246,244,0.08)] select-none">
            <div
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  'radial-gradient(#E7DF86 1px, transparent 1px), radial-gradient(#4EE6B0 1px, transparent 1px)',
                backgroundSize: '64px 64px, 92px 92px',
                backgroundPosition: '12px 18px, 44px 52px'
              }}
              aria-hidden="true"
            />

            {balloons.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handlePopBalloon(b)}
                aria-label="فرقعة بالونة"
                style={{
                  left: `${b.xPercent}%`,
                  top: `${b.yPercent}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                className="absolute group cursor-pointer focus:outline-none p-1.5"
              >
                <div className="relative flex flex-col items-center transition-transform duration-150 group-hover:scale-110 active:scale-90">
                  <svg
                    width={b.isGolden ? 64 : 56}
                    height={b.isGolden ? 86 : 76}
                    viewBox="0 0 60 82"
                    fill="none"
                    className="drop-shadow-[0_0_12px_rgba(78,230,176,0.28)]"
                  >
                    <ellipse
                      cx="30"
                      cy="28"
                      rx="23"
                      ry="26"
                      fill={b.color}
                      fillOpacity={b.isGolden ? '0.32' : '0.22'}
                      stroke={b.color}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M17 18 C17 12, 22 9, 26 9"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path d="M27 54 L33 54 L30 59 Z" fill={b.color} />
                    <path
                      d="M30 59 Q 25 66, 31 72 Q 35 76, 29 81"
                      stroke={b.color}
                      strokeOpacity="0.7"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    style={{ color: b.color }}
                    className="pointer-events-none absolute top-[18px] font-editorial text-xs font-bold whitespace-nowrap"
                  >
                    {b.label}
                  </span>
                </div>
              </button>
            ))}

            <AnimatePresence>
              {bursts.map((burst) => (
                <motion.div
                  key={burst.id}
                  initial={{ opacity: 1, scale: 0.7, y: 0 }}
                  animate={{ opacity: 0, scale: 1.15, y: -36 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.05, ease: 'easeOut' }}
                  style={{
                    left: `${Math.min(82, Math.max(18, burst.xPercent))}%`,
                    top: `${burst.yPercent}%`,
                    transform: 'translate(-50%, -50%)',
                    color: burst.color
                  }}
                  className="pointer-events-none absolute z-20 text-center whitespace-nowrap font-editorial text-base sm:text-lg font-bold drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  {burst.wish}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-4 min-h-[48px] flex items-center justify-center text-center">
            {latestWish ? (
              <motion.p
                key={latestWish}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-editorial text-lg text-[#F2F6F4] px-4 py-2 bg-[#1B1726] border border-[#F28BB2]/55 w-full"
              >
                {latestWish}
              </motion.p>
            ) : (
              <p className="text-xs text-[#9EB0AA]">
                دوسي على أي بالونة طايرة فوق
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

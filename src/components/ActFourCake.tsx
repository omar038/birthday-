import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Wind, RotateCcw, ArrowDown, Flame } from 'lucide-react';
import { BirthdayConfig } from '../types/birthday';
import { ScratchBirthdayGarland } from './ScratchArtDecor';

interface ActFourCakeProps {
  config: BirthdayConfig;
  extinguishedCandles: number[];
  cakeCompleted: boolean;
  onExtinguishCandle: (index: number) => void;
  onBlowAllCandles: () => void;
  onRelightCandles: () => void;
  onContinueToFinale: () => void;
}

const TOTAL_CANDLES = 5;
const CANDLE_STRIPE_COLORS = ['#4EE6B0', '#53C8E8', '#E7DF86', '#A992F5', '#F28BB2'];

export function ActFourCake({
  config,
  extinguishedCandles,
  cakeCompleted,
  onExtinguishCandle,
  onBlowAllCandles,
  onRelightCandles,
  onContinueToFinale
}: ActFourCakeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const celebratedRef = useRef(false);

  useEffect(() => {
    if (!cakeCompleted) {
      celebratedRef.current = false;
      return;
    }
    if (celebratedRef.current) return;
    celebratedRef.current = true;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const width = (canvas.width = canvas.offsetWidth);
    const height = (canvas.height = canvas.offsetHeight);

    const colors = ['#4EE6B0', '#53C8E8', '#E7DF86', '#A992F5', '#F28BB2', '#F2F6F4'];
    const particles = Array.from({ length: 85 }, () => ({
      x: width * 0.5 + (Math.random() - 0.5) * 160,
      y: height * 0.42,
      vx: (Math.random() - 0.5) * 9.5,
      vy: -Math.random() * 9.5 - 3,
      size: Math.random() * 6 + 3,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frameId = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.21;
        p.rotation += p.vRot;
        p.alpha -= 0.008;
        if (p.alpha > 0 && p.y < height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [cakeCompleted]);

  const remaining = TOTAL_CANDLES - extinguishedCandles.length;

  return (
    <section
      id="act-4"
      className="relative py-16 md:py-24 border-b border-[rgba(78,230,176,0.16)] overflow-hidden"
    >
      {config.drawingBgPrimary && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={config.drawingBgPrimary}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.18] mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090B10] via-[#090B10]/70 to-[#090B10]" />
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
        aria-hidden="true"
      />

      <div className="relative z-10 mb-8">
        <ScratchBirthdayGarland />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2
            className="font-editorial text-3xl md:text-5xl font-bold text-[#F2F6F4] mb-4"
            style={{ textWrap: 'balance' }}
          >
            اتمني أمنية واطفي الشمع
          </h2>
          <p className="text-sm md:text-base text-[#D7E2DE] leading-relaxed">
            {config.cakeWishPrompt}
          </p>
          <p className="text-xs text-[#9EB0AA] mt-2 tabular-nums">
            {cakeCompleted ? 'طفيتي الشمع كله' : `فاضل ${remaining} من ${TOTAL_CANDLES} شمعات`}
          </p>
        </div>

        {/* Birthday Cake Stage */}
        <div className="max-w-2xl mx-auto bg-[#12151E]/95 border border-[rgba(78,230,176,0.28)] px-6 py-12 md:p-14 flex flex-col items-center">
          {/* Interactive Candles Row */}
          <div className="relative flex items-end justify-center gap-6 sm:gap-9 mb-[-4px] z-10">
            {Array.from({ length: TOTAL_CANDLES }, (_, index) => {
              const isOut = extinguishedCandles.includes(index);
              const stripeColor = CANDLE_STRIPE_COLORS[index % CANDLE_STRIPE_COLORS.length];
              return (
                <button
                  key={`candle-${index}`}
                  type="button"
                  onClick={() => onExtinguishCandle(index)}
                  disabled={isOut}
                  aria-label={isOut ? `شمعة ${index + 1} مطفية` : `اطفي الشمعة رقم ${index + 1}`}
                  className={`group relative flex flex-col items-center pt-10 px-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EE6B0] ${
                    isOut ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  {!isOut ? (
                    <span className="absolute top-0 left-1/2 animate-flame pointer-events-none">
                      <span className="block w-4 h-7 rounded-full bg-gradient-to-t from-[#53C8E8] via-[#E7DF86] to-[#FFFFFF] shadow-[0_0_22px_rgba(231,223,134,0.8)]" />
                    </span>
                  ) : (
                    <span className="absolute top-2 left-1/2 animate-smoke pointer-events-none">
                      <span className="block w-2.5 h-2.5 rounded-full bg-[#4EE6B0]/55 blur-[2px]" />
                    </span>
                  )}

                  <span className="w-[2px] h-2.5 bg-[#9EB0AA]" />

                  <span
                    className={`w-3.5 sm:w-4 h-16 sm:h-20 border border-[rgba(242,246,244,0.3)] transition-opacity ${
                      isOut ? 'bg-[#1D2230] opacity-75' : 'bg-[#0C0F16] group-hover:scale-[1.04]'
                    } relative overflow-hidden`}
                  >
                    <span
                      className="block w-full h-2 mt-3 -skew-y-12"
                      style={{ backgroundColor: stripeColor }}
                    />
                    <span
                      className="block w-full h-2 mt-4 -skew-y-12"
                      style={{ backgroundColor: stripeColor }}
                    />
                    <span
                      className="block w-full h-2 mt-4 -skew-y-12"
                      style={{ backgroundColor: stripeColor }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Two-Tier Glowing Birthday Cake */}
          <div className="w-full max-w-[360px] flex flex-col items-center select-none">
            <div className="w-[74%] h-20 bg-[#0D1018] border-2 border-[#4EE6B0] relative flex flex-col justify-between overflow-hidden shadow-[0_0_24px_rgba(78,230,176,0.14)]">
              <div className="h-3.5 border-b border-dashed border-[#53C8E8]/70 bg-[#4EE6B0]/10" />
              <div className="text-center font-editorial text-lg font-bold tracking-wide text-[#E7DF86]">
                منار
              </div>
              <div className="h-2.5 bg-gradient-to-r from-[#53C8E8] via-[#4EE6B0] to-[#E7DF86]" />
            </div>

            <div className="w-full h-28 bg-[#0B0E15] border-2 border-[#53C8E8] border-t-0 relative flex flex-col justify-between overflow-hidden shadow-[0_0_28px_rgba(83,200,232,0.12)]">
              <div className="h-3 border-b border-dashed border-[#A992F5]/60 bg-[#53C8E8]/10" />
              <div className="flex items-center justify-center gap-3 text-[#F2F6F4]">
                <span className="h-px w-8 bg-[#E7DF86]/70" />
                <span className="font-timecode text-base font-medium tracking-widest text-[#4EE6B0]">
                  12 · 12
                </span>
                <span className="h-px w-8 bg-[#E7DF86]/70" />
              </div>
              <div className="h-3.5 bg-gradient-to-r from-[#A992F5] via-[#4EE6B0] to-[#E7DF86]" />
            </div>

            <div className="w-[108%] h-3 bg-[#1B2230] border-t border-[#4EE6B0]/45" />
            <div className="w-16 h-6 bg-[#141925] border-x border-[#53C8E8]/30" />
            <div className="w-40 h-2.5 bg-[#1B2230]" />
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {!cakeCompleted ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onBlowAllCandles}
                className="min-h-[48px] px-7 py-3 bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] text-sm font-bold transition-colors inline-flex items-center gap-2.5 cursor-pointer"
              >
                <Wind className="w-4 h-4" />
                <span>اطفي الشمع كله</span>
              </motion.button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onContinueToFinale}
                  className="min-h-[48px] px-7 py-3 bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] text-sm font-bold transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>افتحي الرسالة</span>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onRelightCandles}
                  className="min-h-[48px] px-5 py-3 border border-[rgba(78,230,176,0.35)] hover:border-[#4EE6B0] text-[#F2F6F4] text-xs font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ولّعي الشمع تاني</span>
                </button>
              </>
            )}
          </div>

          {cakeCompleted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-6 border-t border-[rgba(78,230,176,0.2)] text-center max-w-lg"
            >
              <p className="font-editorial text-2xl text-[#E7DF86] leading-relaxed">
                {config.cakeRevealedMessage}
              </p>
            </motion.div>
          ) : (
            <p className="mt-6 text-xs text-[#9EB0AA] inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#E7DF86]" />
              <span>دوسي على كل شمعة تطفيها أو اطفيهم كلهم مرة واحدة</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

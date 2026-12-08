import { useEffect, useState } from 'react';
import { Lock, Heart } from 'lucide-react';
import {
  AnimatedBirthdayCandles,
  ScratchBirthdayGarland,
  ScratchCornerStars
} from './ScratchArtDecor';

export interface CountdownState {
  isUnlocked: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Unlocks automatically at local midnight entering December 12, 2026
export const BIRTHDAY_UNLOCK_TIMESTAMP = new Date(2026, 11, 12, 0, 0, 0, 0).getTime();

export function computeBirthdayCountdown(): CountdownState {
  const diffMs = BIRTHDAY_UNLOCK_TIMESTAMP - Date.now();

  if (diffMs <= 0) {
    return { isUnlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.ceil(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { isUnlocked: false, days, hours, minutes, seconds };
}

export function BirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => computeBirthdayCountdown());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeBirthdayCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (timeLeft.isUnlocked) {
    return (
      <div className="bg-[#12191E]/95 border border-[#4EE6B0]/55 px-6 py-5 text-center">
        <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#4EE6B0]">
          كل سنة وإنتي طيبة يا منورتي ♥
        </p>
      </div>
    );
  }

  const units = [
    { value: timeLeft.days, label: 'يوم', color: 'text-[#4EE6B0]' },
    { value: timeLeft.hours, label: 'ساعة', color: 'text-[#53C8E8]' },
    { value: timeLeft.minutes, label: 'دقيقة', color: 'text-[#E7DF86]' },
    { value: timeLeft.seconds, label: 'ثانية', color: 'text-[#F28BB2]' }
  ];

  return (
    <div className="bg-[#12151E]/95 border border-[rgba(78,230,176,0.24)] p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#9EB0AA] mb-1">العد التنازلي لعيد ميلادك</p>
          <p className="font-editorial text-xl sm:text-2xl font-bold text-[#F2F6F4]">
            فاضل على ١٢ ديسمبر
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3" dir="rtl">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="bg-[#0A0C12] border border-[rgba(242,246,244,0.1)] px-3 sm:px-4 py-2.5 text-center min-w-[64px] sm:min-w-[76px]"
            >
              <span
                className={`block font-timecode text-2xl sm:text-3xl font-bold tabular-nums leading-none ${unit.color}`}
              >
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="block text-[11px] text-[#9EB0AA] mt-1.5">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface BirthdayLockGateProps {
  timeLeft: CountdownState;
  backdropImageUrl: string;
}

export function BirthdayLockGate({ timeLeft, backdropImageUrl }: BirthdayLockGateProps) {
  const units = [
    {
      value: timeLeft.days,
      label: 'يوم',
      color: 'text-[#4EE6B0]',
      border: 'border-[#4EE6B0]/40'
    },
    {
      value: timeLeft.hours,
      label: 'ساعة',
      color: 'text-[#53C8E8]',
      border: 'border-[#53C8E8]/40'
    },
    {
      value: timeLeft.minutes,
      label: 'دقيقة',
      color: 'text-[#E7DF86]',
      border: 'border-[#E7DF86]/40'
    },
    {
      value: timeLeft.seconds,
      label: 'ثانية',
      color: 'text-[#F28BB2]',
      border: 'border-[#F28BB2]/40'
    }
  ];

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-between overflow-hidden">
      {/* Soft glowing backdrop of Manar's drawing */}
      {backdropImageUrl && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={backdropImageUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.22] mix-blend-screen scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090B10]/85 via-[#090B10]/72 to-[#090B10]/92" />
        </div>
      )}

      <div className="relative z-10">
        <ScratchBirthdayGarland />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-10">
        <div className="relative w-full max-w-2xl bg-[#11151F]/92 border border-[rgba(78,230,176,0.34)] p-8 sm:p-12 text-center shadow-2xl overflow-hidden">
          <div className="h-[2px] w-full scratch-glow-line absolute top-0 inset-x-0" />
          <ScratchCornerStars className="hidden sm:block absolute top-3 left-3 opacity-55" />

          <div className="flex items-center justify-center gap-2 text-sm text-[#D7E2DE] mb-6">
            <span className="font-editorial text-xl font-bold text-[#F2F6F4]">قمري</span>
            <Heart className="w-4 h-4 text-[#F28BB2] fill-[#F28BB2]" />
          </div>

          <div className="flex justify-center mb-7 pt-2">
            <AnimatedBirthdayCandles />
          </div>

          <h1
            className="font-editorial text-3xl sm:text-5xl font-bold text-[#F2F6F4] leading-snug mb-4"
            style={{ textWrap: 'balance' }}
          >
            لسه شوية يا منورتي
          </h1>

          <p className="text-base sm:text-lg leading-[1.9] text-[#D7E2DE] max-w-lg mx-auto mb-9">
            في حاجة معمولة مخصوص ليكي هنا.. مش هتتفتح غير يوم عيد ميلادك أول ما العد التنازلي يخلص.
          </p>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-xl mx-auto mb-9" dir="rtl">
            {units.map((unit) => (
              <div
                key={unit.label}
                className={`bg-[#090B10]/95 border ${unit.border} py-4 sm:py-5 px-2 sm:px-4 text-center`}
              >
                <span
                  className={`block font-timecode text-3xl sm:text-5xl font-bold tabular-nums leading-none ${unit.color}`}
                >
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="block text-xs sm:text-sm text-[#9EB0AA] mt-2">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A0D14] border border-[rgba(242,246,244,0.12)] text-xs sm:text-sm text-[#9EB0AA]">
            <Lock className="w-4 h-4 text-[#E7DF86] shrink-0" />
            <span>هتتفتح تلقائي يوم ١٢ ديسمبر الساعة ١٢:٠٠ بالليل</span>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-6 text-center text-xs text-[#9EB0AA]">
        <p className="font-editorial text-sm text-[#D7E2DE]">من عمر لمنار ♥</p>
      </footer>
    </div>
  );
}

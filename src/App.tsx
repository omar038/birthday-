import { useEffect, useState } from 'react';
import { Lock, RotateCcw } from 'lucide-react';
import { QuestProgress } from './types/birthday';
import { DEFAULT_BIRTHDAY_CONFIG, INITIAL_QUEST_PROGRESS } from './data/defaultConfig';
import { cinemaAudio } from './utils/audioEngine';
import { TopBar } from './components/TopBar';
import { ActOneHero } from './components/ActOneHero';
import { ActTwoWordSearch } from './components/ActTwoWordSearch';
import { ActThreeMemories } from './components/ActThreeMemories';
import { ActFourCake } from './components/ActFourCake';
import { ActFiveFinale } from './components/ActFiveFinale';
import { BirthdayAtmosphere, triggerBirthdayFireworks } from './components/BirthdayAtmosphere';
import { ScratchBirthdayBackground } from './components/ScratchArtDecor';
import { BirthdayLockGate, computeBirthdayCountdown } from './components/BirthdayCountdown';

const PROGRESS_STORAGE_KEY = 'manar_1212_progress_v10';

function loadStoredProgress(): QuestProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return INITIAL_QUEST_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<QuestProgress>;
    return { ...INITIAL_QUEST_PROGRESS, ...parsed };
  } catch {
    return INITIAL_QUEST_PROGRESS;
  }
}

export default function App() {
  const config = DEFAULT_BIRTHDAY_CONFIG;
  const [progress, setProgress] = useState<QuestProgress>(() => loadStoredProgress());
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [trackIndex, setTrackIndex] = useState<0 | 1>(0);
  const [countdown, setCountdown] = useState(() => computeBirthdayCountdown());

  const isPreviewOverride =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'omar';
  const isSiteUnlocked = countdown.isUnlocked || isPreviewOverride;

  useEffect(() => {
    if (isSiteUnlocked) return;
    const interval = window.setInterval(() => {
      const next = computeBirthdayCountdown();
      setCountdown(next);
      if (next.isUnlocked) {
        triggerBirthdayFireworks(8);
        window.clearInterval(interval);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isSiteUnlocked]);

  useEffect(() => {
    cinemaAudio.setAudioSource(config.customAudioDataUrl || config.defaultAudioUrl);
  }, [config.customAudioDataUrl, config.defaultAudioUrl]);

  useEffect(() => {
    cinemaAudio.preload();
    const unsubscribe = cinemaAudio.subscribe(({ isPlaying, trackIndex: idx }) => {
      setIsPlayingAudio(isPlaying);
      setTrackIndex(idx);
    });
    return () => {
      unsubscribe();
      cinemaAudio.stop();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const scrollToAct = (act: 1 | 2 | 3 | 4 | 5) => {
    window.setTimeout(() => {
      const el = document.getElementById(`act-${act}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
  };

  const handleToggleAudio = () => {
    cinemaAudio.toggle();
  };

  const handleNextTrack = () => {
    cinemaAudio.nextTrack();
  };

  const handleTearTicket = () => {
    if (!isPlayingAudio) {
      cinemaAudio.start();
    }
    cinemaAudio.playChime();
    triggerBirthdayFireworks(6);
    setProgress((prev) => ({
      ...prev,
      ticketTorn: true,
      unlockedAct: prev.unlockedAct < 2 ? 2 : prev.unlockedAct
    }));
    scrollToAct(2);
  };

  const handleFindWord = (wordId: string) => {
    cinemaAudio.playChime();
    setProgress((prev) => {
      const nextFound = prev.foundWordIds.includes(wordId)
        ? prev.foundWordIds
        : [...prev.foundWordIds, wordId];
      const thresholdMet = nextFound.length >= Math.min(4, config.wordSearchWords.length);
      return {
        ...prev,
        foundWordIds: nextFound,
        unlockedAct: thresholdMet && prev.unlockedAct < 3 ? 3 : prev.unlockedAct
      };
    });
  };

  const handleCompleteMemoryMatch = () => {
    cinemaAudio.playChime();
    triggerBirthdayFireworks(6);
    setProgress((prev) => ({
      ...prev,
      memoryMatchCompleted: true,
      unlockedAct: prev.unlockedAct < 3 ? 3 : prev.unlockedAct
    }));
  };

  const handleCompleteBalloons = () => {
    cinemaAudio.playChime();
    setProgress((prev) => ({
      ...prev,
      balloonsCompleted: true,
      unlockedAct: prev.unlockedAct < 3 ? 3 : prev.unlockedAct
    }));
  };

  const handleUnlockMemories = () => {
    cinemaAudio.playChime();
    setProgress((prev) => ({
      ...prev,
      unlockedAct: prev.unlockedAct < 3 ? 3 : prev.unlockedAct
    }));
    scrollToAct(3);
  };

  const handleFlipPolaroid = (id: string) => {
    cinemaAudio.playSoftClick();
    setProgress((prev) => ({
      ...prev,
      flippedPolaroidIds: prev.flippedPolaroidIds.includes(id)
        ? prev.flippedPolaroidIds
        : [...prev.flippedPolaroidIds, id]
    }));
  };

  const handleRevealReason = (id: string) => {
    cinemaAudio.playSoftClick();
    setProgress((prev) => ({
      ...prev,
      revealedReasonIds: prev.revealedReasonIds.includes(id)
        ? prev.revealedReasonIds
        : [...prev.revealedReasonIds, id]
    }));
  };

  const handleRevealAllReasons = () => {
    cinemaAudio.playChime();
    setProgress((prev) => ({
      ...prev,
      revealedReasonIds: config.reasons.map((r) => r.id)
    }));
  };

  const handleUnlockCake = () => {
    cinemaAudio.playChime();
    setProgress((prev) => ({
      ...prev,
      unlockedAct: prev.unlockedAct < 4 ? 4 : prev.unlockedAct
    }));
    scrollToAct(4);
  };

  const handleExtinguishCandle = (index: number) => {
    cinemaAudio.playSoftClick();
    setProgress((prev) => {
      if (prev.extinguishedCandles.includes(index)) return prev;
      const nextCandles = [...prev.extinguishedCandles, index];
      const completed = nextCandles.length >= 5;
      if (completed) {
        cinemaAudio.playChime();
        triggerBirthdayFireworks(8);
      }
      return {
        ...prev,
        extinguishedCandles: nextCandles,
        cakeCompleted: completed || prev.cakeCompleted,
        unlockedAct: completed && prev.unlockedAct < 5 ? 5 : prev.unlockedAct
      };
    });
  };

  const handleBlowAllCandles = () => {
    const remaining = [0, 1, 2, 3, 4].filter((i) => !progress.extinguishedCandles.includes(i));
    remaining.forEach((candleIdx, seq) => {
      window.setTimeout(() => {
        handleExtinguishCandle(candleIdx);
      }, seq * 130);
    });
  };

  const handleRelightCandles = () => {
    cinemaAudio.playSoftClick();
    setProgress((prev) => ({
      ...prev,
      extinguishedCandles: [],
      cakeCompleted: false
    }));
  };

  const handleOpenEnvelope = () => {
    cinemaAudio.playChime();
    triggerBirthdayFireworks(6);
    setProgress((prev) => ({
      ...prev,
      envelopeOpened: true
    }));
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_QUEST_PROGRESS);
    scrollToAct(1);
  };

  const nextLockedTeaser: Record<number, { actTitle: string; requirement: string }> = {
    1: {
      actTitle: 'الألعاب',
      requirement: 'اضغطي «ابدئي الاحتفال» فوق عشان نبدأ.'
    },
    2: {
      actTitle: 'ألبوم صورنا وذكرياتنا',
      requirement: 'طلّعي ٤ كلمات أو خلّصي أي لعبة من اللي فوق عشان يتفتحلك.'
    },
    3: {
      actTitle: 'التورتة والشمع',
      requirement: 'اقلبي صورتين وافتحي ٣ حاجات من اللي فوق.'
    },
    4: {
      actTitle: 'الظرف والرسالة',
      requirement: 'اطفي شمع التورتة الأول عشان يتفتحلك الظرف.'
    }
  };

  if (!isSiteUnlocked) {
    return (
      <div className="relative min-h-screen bg-[#090B10] text-[#F2F6F4] scratch-canvas flex flex-col">
        <ScratchBirthdayBackground />
        <BirthdayAtmosphere />
        <BirthdayLockGate
          timeLeft={countdown}
          backdropImageUrl={config.drawingBgPrimary}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#090B10] text-[#F2F6F4] scratch-canvas flex flex-col">
      <ScratchBirthdayBackground />
      <BirthdayAtmosphere />

      <TopBar
        unlockedAct={progress.unlockedAct}
        isPlayingAudio={isPlayingAudio}
        trackIndex={trackIndex}
        onToggleAudio={handleToggleAudio}
        onNextTrack={handleNextTrack}
        onJumpToAct={scrollToAct}
      />

      <main className="relative z-10 flex-1">
        <ActOneHero
          config={config}
          ticketTorn={progress.ticketTorn}
          onTearTicket={handleTearTicket}
          onContinueToActTwo={() => scrollToAct(2)}
        />

        {progress.unlockedAct >= 2 && (
          <ActTwoWordSearch
            grid={config.wordSearchGrid}
            words={config.wordSearchWords}
            foundWordIds={progress.foundWordIds}
            polaroids={config.polaroids}
            memoryMatchCompleted={Boolean(progress.memoryMatchCompleted)}
            balloonsCompleted={Boolean(progress.balloonsCompleted)}
            memoryPhotoUrl={config.wordGameMemoryPhoto}
            drawingBackdropUrl={config.drawingBgSecondary}
            onFindWord={handleFindWord}
            onCompleteMemoryMatch={handleCompleteMemoryMatch}
            onCompleteBalloons={handleCompleteBalloons}
            onUnlockMemories={handleUnlockMemories}
            isMemoriesUnlocked={progress.unlockedAct >= 3}
          />
        )}

        {progress.unlockedAct >= 3 && (
          <ActThreeMemories
            config={config}
            flippedPolaroidIds={progress.flippedPolaroidIds}
            revealedReasonIds={progress.revealedReasonIds}
            isActFourUnlocked={progress.unlockedAct >= 4}
            onFlipPolaroid={handleFlipPolaroid}
            onRevealReason={handleRevealReason}
            onRevealAllReasons={handleRevealAllReasons}
            onUnlockCake={handleUnlockCake}
          />
        )}

        {progress.unlockedAct >= 4 && (
          <ActFourCake
            config={config}
            extinguishedCandles={progress.extinguishedCandles}
            cakeCompleted={progress.cakeCompleted}
            onExtinguishCandle={handleExtinguishCandle}
            onBlowAllCandles={handleBlowAllCandles}
            onRelightCandles={handleRelightCandles}
            onContinueToFinale={() => scrollToAct(5)}
          />
        )}

        {progress.unlockedAct >= 5 && (
          <ActFiveFinale
            config={config}
            envelopeOpened={progress.envelopeOpened}
            onOpenEnvelope={handleOpenEnvelope}
          />
        )}

        {progress.unlockedAct < 5 && (
          <section className="py-14">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="border border-dashed border-[rgba(78,230,176,0.24)] bg-[#11151E] p-7 md:p-9 flex items-start gap-4">
                <Lock className="w-5 h-5 text-[#4EE6B0] mt-1 shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="font-editorial text-xl md:text-2xl text-[#F2F6F4]">
                    {nextLockedTeaser[progress.unlockedAct].actTitle}
                  </p>
                  <p className="text-sm text-[#9EB0AA] mt-1">
                    {nextLockedTeaser[progress.unlockedAct].requirement}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[rgba(78,230,176,0.16)] bg-[#07090D]">
        <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9EB0AA]">
          <p className="font-editorial text-sm text-[#D7E2DE]">
            من عمر لمنار ♥
          </p>

          {progress.unlockedAct >= 5 && (
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1.5 text-[#9EB0AA] hover:text-[#4EE6B0] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ابداي من الأول</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

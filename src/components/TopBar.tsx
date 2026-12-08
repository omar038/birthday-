import { Volume2, VolumeX, Lock, Heart, SkipForward } from 'lucide-react';

interface TopBarProps {
  unlockedAct: 1 | 2 | 3 | 4 | 5;
  isPlayingAudio: boolean;
  trackIndex: 0 | 1;
  onToggleAudio: () => void;
  onNextTrack: () => void;
  onJumpToAct: (act: 1 | 2 | 3 | 4 | 5) => void;
}

const NAV_ITEMS: Array<{ act: 1 | 2 | 3 | 4 | 5; label: string; id: string }> = [
  { act: 1, label: 'البداية', id: 'act-1' },
  { act: 2, label: 'الألعاب', id: 'act-2' },
  { act: 3, label: 'الذكريات', id: 'act-3' },
  { act: 4, label: 'التورتة', id: 'act-4' },
  { act: 5, label: 'الرسالة', id: 'act-5' }
];

export function TopBar({
  unlockedAct,
  isPlayingAudio,
  trackIndex,
  onToggleAudio,
  onNextTrack,
  onJumpToAct
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(78,230,176,0.16)] bg-[#090B10]/92 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onJumpToAct(1)}
          className="inline-flex items-center gap-2 font-editorial text-xl md:text-2xl font-bold tracking-tight text-[#F2F6F4] hover:text-[#4EE6B0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EE6B0]"
          title="البداية"
        >
          <span>قمري</span>
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <Heart className="w-4 h-4 text-[#F28BB2] fill-[#F28BB2]" />
            <Heart className="w-3.5 h-3.5 text-[#4EE6B0] fill-[#4EE6B0]" />
          </span>
        </button>

        {/* Zone 2: Navigation links */}
        <nav aria-label="أقسام الصفحة" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isUnlocked = item.act <= unlockedAct;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToAct(item.act)}
                disabled={!isUnlocked}
                className={`inline-flex items-center gap-1.5 text-sm font-normal transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EE6B0] ${
                  isUnlocked
                    ? 'text-[#F2F6F4]/85 hover:text-[#4EE6B0] hover:underline underline-offset-8 decoration-[#E7DF86] cursor-pointer'
                    : 'text-[#9EB0AA]/40 cursor-not-allowed'
                }`}
              >
                {!isUnlocked && <Lock className="w-3 h-3" strokeWidth={1.6} aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Audio toggle + Next song */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs md:text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EE6B0] ${
              isPlayingAudio
                ? 'bg-[#4EE6B0] text-[#090B10] hover:bg-[#6FF0C2]'
                : 'border border-[rgba(78,230,176,0.45)] text-[#F2F6F4] hover:border-[#4EE6B0] hover:bg-[#4EE6B0]/10'
            }`}
          >
            {isPlayingAudio ? (
              <Volume2 className="w-4 h-4 shrink-0" strokeWidth={2} />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            )}
            <span>
              {isPlayingAudio
                ? `إيقاف (${trackIndex === 0 ? '١/٢' : '٢/٢'})`
                : 'تشغيل الأغاني'}
            </span>
          </button>

          <button
            type="button"
            onClick={onNextTrack}
            title={trackIndex === 0 ? 'الأغنية التانية' : 'الأغنية الأولى'}
            aria-label="تبديل الأغنية"
            className="inline-flex items-center justify-center w-9 h-9 border border-[rgba(78,230,176,0.35)] hover:border-[#4EE6B0] text-[#D7E2DE] hover:text-[#4EE6B0] rounded-sm transition-colors cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

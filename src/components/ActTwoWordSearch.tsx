import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { KeyRound, ArrowDown, Check, Grid3x3, Sparkles, PartyPopper, Clock } from 'lucide-react';
import { PolaroidMemory, WordSearchWord } from '../types/birthday';
import { CinemaImage } from './CinemaImage';
import { MemoryMatchMiniGame } from './MemoryMatchMiniGame';
import { BirthdayBalloonsMiniGame } from './BirthdayBalloonsMiniGame';
import { triggerBirthdayFireworks } from './BirthdayAtmosphere';
import { ScratchStarDivider } from './ScratchArtDecor';

interface ActTwoWordSearchProps {
  grid: string[][];
  words: WordSearchWord[];
  foundWordIds: string[];
  polaroids: PolaroidMemory[];
  memoryMatchCompleted: boolean;
  balloonsCompleted: boolean;
  memoryPhotoUrl: string;
  drawingBackdropUrl: string;
  onFindWord: (wordId: string) => void;
  onCompleteMemoryMatch: () => void;
  onCompleteBalloons: () => void;
  onUnlockMemories: () => void;
  isMemoriesUnlocked: boolean;
}

const FOUND_WORD_THEMES = [
  { cell: 'bg-[#4EE6B0]/28 border-[#4EE6B0] text-[#B8FCE4]', tag: 'bg-[#4EE6B0]/18 border-[#4EE6B0] text-[#4EE6B0]' },
  { cell: 'bg-[#53C8E8]/28 border-[#53C8E8] text-[#C8F2FF]', tag: 'bg-[#53C8E8]/18 border-[#53C8E8] text-[#53C8E8]' },
  { cell: 'bg-[#E7DF86]/28 border-[#E7DF86] text-[#FFFAC8]', tag: 'bg-[#E7DF86]/18 border-[#E7DF86] text-[#E7DF86]' },
  { cell: 'bg-[#A992F5]/28 border-[#A992F5] text-[#E6DCFF]', tag: 'bg-[#A992F5]/18 border-[#A992F5] text-[#A992F5]' },
  { cell: 'bg-[#F28BB2]/28 border-[#F28BB2] text-[#FFD8E8]', tag: 'bg-[#F28BB2]/18 border-[#F28BB2] text-[#F28BB2]' },
  { cell: 'bg-[#7CE88F]/28 border-[#7CE88F] text-[#D7FFDD]', tag: 'bg-[#7CE88F]/18 border-[#7CE88F] text-[#7CE88F]' },
  { cell: 'bg-[#F5B971]/28 border-[#F5B971] text-[#FFE8CC]', tag: 'bg-[#F5B971]/18 border-[#F5B971] text-[#F5B971]' },
  { cell: 'bg-[#6CE5E8]/28 border-[#6CE5E8] text-[#D2FAFC]', tag: 'bg-[#6CE5E8]/18 border-[#6CE5E8] text-[#6CE5E8]' },
  { cell: 'bg-[#D69DF5]/28 border-[#D69DF5] text-[#F4E0FF]', tag: 'bg-[#D69DF5]/18 border-[#D69DF5] text-[#D69DF5]' }
];

function cellKey(r: number, c: number): string {
  return `${r}-${c}`;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Smooth 8-direction line snapping (Horizontal, Vertical, and 45-degree Diagonals)
 * so sliding across diagonal or reversed words feels effortless on touch screens.
 */
function getEightDirectionLine(
  start: [number, number],
  end: [number, number],
  maxRows: number,
  maxCols: number
): Array<[number, number]> {
  const [r1, c1] = start;
  const [r2, c2] = end;
  const dr = r2 - r1;
  const dc = c2 - c1;

  if (dr === 0 && dc === 0) return [[r1, c1]];

  // Quantize angle to nearest 45-degree step (0..7)
  const angle = Math.atan2(dr, dc);
  const octant = Math.round(angle / (Math.PI / 4));
  const stepR = Math.round(Math.sin((octant * Math.PI) / 4));
  const stepC = Math.round(Math.cos((octant * Math.PI) / 4));

  const distance = Math.max(Math.abs(dr), Math.abs(dc));
  const result: Array<[number, number]> = [];

  for (let i = 0; i <= distance; i++) {
    const r = r1 + stepR * i;
    const c = c1 + stepC * i;
    if (r < 0 || r >= maxRows || c < 0 || c >= maxCols) break;
    result.push([r, c]);
  }
  return result;
}

export function ActTwoWordSearch({
  grid,
  words,
  foundWordIds,
  polaroids,
  memoryMatchCompleted,
  balloonsCompleted,
  memoryPhotoUrl,
  drawingBackdropUrl,
  onFindWord,
  onCompleteMemoryMatch,
  onCompleteBalloons,
  onUnlockMemories,
  isMemoriesUnlocked
}: ActTwoWordSearchProps) {
  const [balloonsPopped, setBalloonsPopped] = useState(0);
  const [memoryPairsFound, setMemoryPairsFound] = useState(0);

  const [selectedCells, setSelectedCells] = useState<Array<[number, number]>>([]);
  const [lastFoundWord, setLastFoundWord] = useState<WordSearchWord | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<[number, number] | null>(null);
  const lastCellKeyRef = useRef<string | null>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const selectedCellsRef = useRef<Array<[number, number]>>([]);

  const rowsCount = grid.length;
  const colsCount = grid[0]?.length ?? 9;
  const allFound = foundWordIds.length === words.length;

  useEffect(() => {
    if (!timerStarted || allFound) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerStarted, allFound]);

  const foundCellThemeMap = useMemo(() => {
    const map = new Map<string, number>();
    words.forEach((word, wIdx) => {
      if (foundWordIds.includes(word.id)) {
        word.cells.forEach(([r, c]) => {
          map.set(cellKey(r, c), wIdx % FOUND_WORD_THEMES.length);
        });
      }
    });
    return map;
  }, [words, foundWordIds]);

  const checkAndComplete = (cells: Array<[number, number]>): boolean => {
    if (cells.length < 2) return false;
    const forward = cells.map(([r, c]) => cellKey(r, c)).join('|');

    const matched = words.find((w) => {
      if (foundWordIds.includes(w.id)) return false;
      const target = w.cells.map(([r, c]) => cellKey(r, c)).join('|');
      return target === forward;
    });

    if (matched) {
      onFindWord(matched.id);
      triggerBirthdayFireworks(2);
      setLastFoundWord(matched);
      isDraggingRef.current = false;
      dragStartRef.current = null;
      lastCellKeyRef.current = null;
      selectedCellsRef.current = [];
      setSelectedCells([]);
      return true;
    }
    return false;
  };

  // Ultra-fast O(1) coordinate math without DOM layout thrashing
  const getCellFromCoords = (clientX: number, clientY: number): [number, number] | null => {
    const rect = cachedRectRef.current ?? gridRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;

    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return null;

    const row = Math.min(rowsCount - 1, Math.max(0, Math.floor(relY * rowsCount)));
    // RTL grid: col 0 is rightmost, col (colsCount - 1) is leftmost
    const visualCol = Math.min(colsCount - 1, Math.max(0, Math.floor(relX * colsCount)));
    const rtlCol = colsCount - 1 - visualCol;
    return [row, rtlCol];
  };

  const handleGridPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = gridRef.current?.getBoundingClientRect() ?? null;
    cachedRectRef.current = rect;
    const hit = getCellFromCoords(e.clientX, e.clientY);
    if (!hit) return;

    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture isn't supported
    }

    if (!timerStarted) setTimerStarted(true);
    isDraggingRef.current = true;
    dragStartRef.current = hit;
    lastCellKeyRef.current = cellKey(hit[0], hit[1]);
    selectedCellsRef.current = [hit];
    setSelectedCells([hit]);
  };

  const handleGridPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    e.preventDefault();

    const hit = getCellFromCoords(e.clientX, e.clientY);
    if (!hit) return;

    const hitKey = cellKey(hit[0], hit[1]);
    if (hitKey === lastCellKeyRef.current) return;
    lastCellKeyRef.current = hitKey;

    const line = getEightDirectionLine(dragStartRef.current, hit, rowsCount, colsCount);
    selectedCellsRef.current = line;
    setSelectedCells(line);
    checkAndComplete(line);
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const current = selectedCellsRef.current;

    if (current.length >= 2) {
      const matched = checkAndComplete(current);
      if (!matched) {
        dragStartRef.current = null;
        lastCellKeyRef.current = null;
        selectedCellsRef.current = [];
        setSelectedCells([]);
      }
    } else {
      dragStartRef.current = null;
      lastCellKeyRef.current = null;
      selectedCellsRef.current = [];
      setSelectedCells([]);
    }
    cachedRectRef.current = null;
  };

  const selectedSet = useMemo(
    () => new Set(selectedCells.map(([r, c]) => cellKey(r, c))),
    [selectedCells]
  );

  const draggedWordPreview = selectedCells
    .map(([r, c]) => grid[r]?.[c] ?? '')
    .join('');

  const cellCenterPct = (r: number, c: number) => {
    const xPct = ((colsCount - 1 - c + 0.5) / colsCount) * 100;
    const yPct = ((r + 0.5) / rowsCount) * 100;
    return { xPct, yPct };
  };

  const dragLineCoords =
    selectedCells.length >= 2
      ? {
          from: cellCenterPct(selectedCells[0][0], selectedCells[0][1]),
          to: cellCenterPct(
            selectedCells[selectedCells.length - 1][0],
            selectedCells[selectedCells.length - 1][1]
          )
        }
      : null;

  const requiredToUnlock = Math.min(4, words.length);
  const canUnlockNext =
    foundWordIds.length >= requiredToUnlock ||
    balloonsCompleted ||
    memoryMatchCompleted ||
    isMemoriesUnlocked;

  const jumpToGame = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="act-2"
      className="relative py-16 md:py-24 border-b border-[rgba(78,230,176,0.16)] overflow-hidden"
    >
      {drawingBackdropUrl && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <img
            src={drawingBackdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.2] mix-blend-screen scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090B10] via-[#090B10]/74 to-[#090B10]" />
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Clean Games Header + Quick Jump Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-7 mb-10 border-b border-[rgba(78,230,176,0.22)]">
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#F2F6F4]">
            شوية ألعاب لينا
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => jumpToGame('game-word-search')}
              className="min-h-[42px] px-3.5 py-2 bg-[#121722] hover:bg-[#192330] border border-[#4EE6B0]/50 text-xs font-bold text-[#4EE6B0] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <Grid3x3 className="w-3.5 h-3.5 shrink-0" />
              <span>الكلمات المتقاطعة ({foundWordIds.length}/{words.length})</span>
            </button>

            <button
              type="button"
              onClick={() => jumpToGame('game-balloons')}
              className="min-h-[42px] px-3.5 py-2 bg-[#121722] hover:bg-[#192330] border border-[#F28BB2]/50 text-xs font-bold text-[#F28BB2] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <PartyPopper className="w-3.5 h-3.5 shrink-0" />
              <span>
                البالونات {balloonsCompleted ? '(تم ✓)' : `(${Math.min(balloonsPopped, 12)}/12)`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToGame('game-memory-match')}
              className="min-h-[42px] px-3.5 py-2 bg-[#121722] hover:bg-[#192330] border border-[#53C8E8]/50 text-xs font-bold text-[#53C8E8] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>
                الصور المتشابهة {memoryMatchCompleted ? '(تم ✓)' : `(${memoryPairsFound}/6)`}
              </span>
            </button>
          </div>
        </div>

        {/* GAME 1: 9x9 MULTI-DIRECTIONAL WORD SEARCH */}
        <div id="game-word-search" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h3
                  className="font-editorial text-3xl md:text-4xl font-bold text-[#F2F6F4] leading-snug mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  لعبة الكلمات المتقاطعة
                </h3>

                <p className="text-sm md:text-base leading-[1.85] text-[#D7E2DE]">
                  فاكرة اللعبة اللي كنا بنلعبها سوا؟ المرة دي أصعب شوية.. الكلمات متشابكة بالطول وبالعرض وبالعكس وبالورب! اسحبي على الحروف وشوفي هتطلّعي كام كلمة.
                </p>
              </div>

              {/* Zero-Hint Mystery Word Slots */}
              <div className="bg-[#12151E]/95 border border-[rgba(78,230,176,0.22)] p-4 sm:p-5">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[rgba(242,246,244,0.1)]">
                  <span className="text-xs font-semibold text-[#F2F6F4]">
                    الكلمات ({foundWordIds.length} / {words.length})
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-timecode text-xs text-[#E7DF86] tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTimer(elapsedSeconds)}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
                  {words.map((item, idx) => {
                    const found = foundWordIds.includes(item.id);
                    const theme = FOUND_WORD_THEMES[idx % FOUND_WORD_THEMES.length];

                    return (
                      <div
                        key={item.id}
                        aria-label={found ? item.word : 'كلمة مخفية'}
                        className={`min-h-[42px] px-2 py-2 border text-center transition-colors flex items-center justify-center gap-1 ${
                          found
                            ? theme.tag
                            : 'bg-[#0A0C12] border-[rgba(242,246,244,0.09)] text-[#9EB0AA]/35'
                        }`}
                      >
                        {found ? (
                          <span className="inline-flex items-center gap-1">
                            <span className="font-editorial text-base font-bold whitespace-nowrap">
                              {item.word}
                            </span>
                            <Check className="w-3 h-3 shrink-0" />
                          </span>
                        ) : (
                          <span
                            className="w-8 h-1 bg-[rgba(242,246,244,0.12)] block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {memoryPhotoUrl && (
                <div className="bg-[#12151E]/95 border border-[rgba(242,246,244,0.12)] p-4 flex items-center gap-4">
                  <div className="w-16 h-16 shrink-0 overflow-hidden border border-[rgba(78,230,176,0.25)]">
                    <CinemaImage
                      src={memoryPhotoUrl}
                      alt="اللعبة اللي كنا بنلعبها سوا"
                      monochrome={false}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-editorial text-lg font-bold text-[#F2F6F4]">
                      اللعبة اللي كنا بنلعبها سوا
                    </p>
                    <p className="text-xs text-[#9EB0AA] mt-0.5 leading-relaxed">
                      فيها ١٦ كلمة متشابكة في كل الاتجاهات
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Lightweight Smooth 9x9 Drag-and-Slide Board */}
            <div className="lg:col-span-7" data-no-fireworks="true">
              <div className="bg-[#12151E]/95 border border-[rgba(78,230,176,0.3)] p-3.5 sm:p-6">
                <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[rgba(242,246,244,0.1)] min-h-[38px]">
                  <span className="text-xs font-semibold text-[#53C8E8]">
                    اسحبي على الحروف
                  </span>
                  <div className="text-base font-bold text-[#E7DF86] min-h-[24px]">
                    {draggedWordPreview ? (
                      <span className="tracking-wide px-2.5 py-0.5 bg-[#090B10] border border-[#E7DF86]/45">
                        {draggedWordPreview}
                      </span>
                    ) : (
                      <span className="text-xs font-normal text-[#9EB0AA]">
                        بالطول أو بالعرض أو بالورب
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative max-w-[650px] mx-auto">
                  {dragLineCoords && (
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full z-20"
                    >
                      <line
                        x1={dragLineCoords.from.xPct}
                        y1={dragLineCoords.from.yPct}
                        x2={dragLineCoords.to.xPct}
                        y2={dragLineCoords.to.yPct}
                        stroke="#4EE6B0"
                        strokeOpacity="0.45"
                        strokeWidth="4.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}

                  <div
                    ref={gridRef}
                    dir="rtl"
                    role="grid"
                    aria-label="شبكة الكلمات المتقاطعة"
                    onPointerDown={handleGridPointerDown}
                    onPointerMove={handleGridPointerMove}
                    onPointerUp={finishDrag}
                    onPointerCancel={finishDrag}
                    style={{ gridTemplateColumns: `repeat(${colsCount}, minmax(0, 1fr))` }}
                    className="grid gap-1 sm:gap-2 select-none touch-none cursor-grab active:cursor-grabbing relative z-10"
                  >
                    {grid.map((row, rIdx) =>
                      row.map((letter, cIdx) => {
                        const key = cellKey(rIdx, cIdx);
                        const isSelected = selectedSet.has(key);
                        const foundThemeIdx = foundCellThemeMap.get(key);
                        const isFound = foundThemeIdx !== undefined;

                        let cellClass =
                          'bg-[#0B0D13] border-[rgba(242,246,244,0.16)] text-[#F2F6F4]';
                        if (isSelected) {
                          cellClass = 'bg-[#4EE6B0] border-[#E7DF86] text-[#090B10] z-30';
                        } else if (isFound) {
                          cellClass = FOUND_WORD_THEMES[foundThemeIdx].cell;
                        }

                        return (
                          <div
                            key={key}
                            role="gridcell"
                            className={`aspect-square min-h-[36px] sm:min-h-[54px] md:min-h-[60px] border text-lg sm:text-2xl font-bold flex items-center justify-center select-none ${cellClass}`}
                          >
                            {letter}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Discovered Word Memory Toast */}
                <div className="mt-5 min-h-[68px] flex items-center justify-center">
                  {lastFoundWord ? (
                    <motion.div
                      key={lastFoundWord.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full px-4 py-3 bg-[#152225] border border-[#4EE6B0]/60 flex items-center gap-3.5 text-right"
                    >
                      {lastFoundWord.photoUrl && (
                        <div className="w-12 h-12 shrink-0 overflow-hidden border border-[#E7DF86]/60">
                          <CinemaImage
                            src={lastFoundWord.photoUrl}
                            alt={lastFoundWord.word}
                            monochrome={false}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <p className="font-editorial text-lg sm:text-xl font-bold text-[#4EE6B0]">
                          {lastFoundWord.word} ✓
                        </p>
                        <p className="text-xs sm:text-sm text-[#F2F6F4] leading-relaxed">
                          {lastFoundWord.celebrationNote}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="text-xs text-[#9EB0AA] text-center">
                      الكلمات ممكن تكون من اليمين للشمال، أو بالعكس، أو لفوق، أو لتحت، أو بالورب
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ScratchStarDivider />

        {/* GAME 2: BALLOON POP */}
        <div id="game-balloons" className="scroll-mt-24" data-no-fireworks="true">
          <BirthdayBalloonsMiniGame
            isCompleted={balloonsCompleted}
            onComplete={onCompleteBalloons}
            onProgressChange={setBalloonsPopped}
          />
        </div>

        <ScratchStarDivider />

        {/* GAME 3: MEMORY MATCH */}
        <div id="game-memory-match" className="scroll-mt-24" data-no-fireworks="true">
          <MemoryMatchMiniGame
            polaroids={polaroids}
            isCompleted={memoryMatchCompleted}
            onComplete={onCompleteMemoryMatch}
            onProgressChange={setMemoryPairsFound}
          />
        </div>

        {/* Unlock Gate for Memories */}
        <div className="mt-12 p-6 bg-[#12191E] border border-[#4EE6B0]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <KeyRound
              className={`w-5 h-5 mt-1 shrink-0 ${
                canUnlockNext ? 'text-[#4EE6B0]' : 'text-[#9EB0AA]'
              }`}
              strokeWidth={1.75}
            />
            <div>
              <p className="font-editorial text-xl font-bold text-[#F2F6F4]">
                {allFound && balloonsCompleted && memoryMatchCompleted
                  ? 'كسبتي كل الألعاب!'
                  : canUnlockNext
                    ? 'الألبوم اتفتحلك!'
                    : `طلّعي ${requiredToUnlock - foundWordIds.length} كلمات أو خلّصي أي لعبة من اللي فوق`}
              </p>
              <p className="text-sm text-[#9EB0AA] mt-0.5">
                {canUnlockNext
                  ? 'تقدري تكملي لعب أو تنزلي تشوفي صورنا وذكرياتنا.'
                  : 'عشان نفتحلك ألبوم صورنا اللي تحت.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onUnlockMemories}
            disabled={!canUnlockNext}
            className={`px-6 py-3 text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
              canUnlockNext
                ? 'bg-[#4EE6B0] hover:bg-[#6FF0C2] text-[#090B10] cursor-pointer'
                : 'bg-[#1A1F2B] text-[#9EB0AA]/50 cursor-not-allowed'
            }`}
          >
            <span>افتحي الألبوم</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Dual-track birthday audio engine:
// Track 1 (plays first): YouTube song (a_vfYHbLr7Y) via official YouTube IFrame Player API
// Track 2 (plays next): Omar's uploaded romantic MP3 song
// Also provides gentle Web Audio UI chimes and seamless auto-advance between tracks.

import { DEFAULT_ROMANTIC_SONG_URL, FIRST_YOUTUBE_SONG_ID } from '../data/defaultConfig';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: number | string;
      height?: number | string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface AudioEngineState {
  isPlaying: boolean;
  trackIndex: 0 | 1;
}

type StateListener = (state: AudioEngineState) => void;

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private trackIndex: 0 | 1 = 0; // 0 = YouTube first song, 1 = Uploaded MP3 second song
  private audioEl: HTMLAudioElement | null = null;
  private activeMp3Url: string = DEFAULT_ROMANTIC_SONG_URL;

  private ytPlayer: YTPlayerInstance | null = null;
  private ytReady = false;
  private ytFailed = false;
  private ytInitializing = false;
  private pendingYtPlay = false;

  private listeners = new Set<StateListener>();

  private notify(): void {
    const snapshot: AudioEngineState = {
      isPlaying: this.isPlaying,
      trackIndex: this.trackIndex
    };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener({ isPlaying: this.isPlaying, trackIndex: this.trackIndex });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** Preload the hidden YouTube IFrame Player so clicking Play starts synchronously in gesture */
  public preload(): void {
    if (typeof window === 'undefined' || this.ytInitializing || this.ytPlayer || this.ytFailed) {
      return;
    }
    this.ytInitializing = true;

    const mountPlayer = () => {
      if (!window.YT?.Player || this.ytPlayer) return;

      let host = document.getElementById('yt-birthday-audio-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'yt-birthday-audio-host';
        host.setAttribute('aria-hidden', 'true');
        host.style.position = 'fixed';
        host.style.bottom = '0';
        host.style.left = '0';
        host.style.width = '1px';
        host.style.height = '1px';
        host.style.opacity = '0.01';
        host.style.pointerEvents = 'none';
        host.style.overflow = 'hidden';
        host.style.zIndex = '-1';
        document.body.appendChild(host);
      }

      const playerNode = document.createElement('div');
      host.innerHTML = '';
      host.appendChild(playerNode);

      try {
        this.ytPlayer = new window.YT.Player(playerNode, {
          videoId: FIRST_YOUTUBE_SONG_ID,
          width: 1,
          height: 1,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin
          },
          events: {
            onReady: () => {
              this.ytReady = true;
              try {
                this.ytPlayer?.unMute();
                this.ytPlayer?.setVolume(80);
              } catch {
                // Ignore volume call issues
              }
              if (this.pendingYtPlay && this.isPlaying && this.trackIndex === 0) {
                this.pendingYtPlay = false;
                try {
                  this.ytPlayer?.playVideo();
                } catch {
                  this.fallbackToMp3();
                }
              }
            },
            onStateChange: (event) => {
              // 0 = ENDED -> automatically advance to Track 2 (uploaded MP3)
              if (event.data === 0 && this.isPlaying && this.trackIndex === 0) {
                this.switchToTrack(1, true);
              }
            },
            onError: () => {
              this.ytFailed = true;
              this.pendingYtPlay = false;
              if (this.isPlaying && this.trackIndex === 0) {
                this.fallbackToMp3();
              }
            }
          }
        });
      } catch {
        this.ytFailed = true;
        this.ytInitializing = false;
      }
    };

    if (window.YT?.Player) {
      mountPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      mountPlayer();
    };

    if (!document.getElementById('youtube-iframe-api-script')) {
      const script = document.createElement('script');
      script.id = 'youtube-iframe-api-script';
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.ytFailed = true;
        this.ytInitializing = false;
        if (this.isPlaying && this.trackIndex === 0) {
          this.fallbackToMp3();
        }
      };
      document.head.appendChild(script);
    }
  }

  private ensureAudioEl(): HTMLAudioElement {
    if (!this.audioEl) {
      this.audioEl = new Audio(this.activeMp3Url);
      this.audioEl.volume = 0.72;
      this.audioEl.onended = () => {
        if (!this.isPlaying) return;
        if (!this.ytFailed) {
          this.switchToTrack(0, true);
        } else {
          if (this.audioEl) {
            this.audioEl.currentTime = 0;
            void this.audioEl.play().catch(() => {});
          }
        }
      };
    }
    return this.audioEl;
  }

  private fallbackToMp3(): void {
    this.trackIndex = 1;
    const audio = this.ensureAudioEl();
    audio.currentTime = 0;
    void audio.play().catch(() => {
      this.isPlaying = false;
      this.notify();
    });
    this.notify();
  }

  public setAudioSource(url: string | null): void {
    const nextUrl = url || DEFAULT_ROMANTIC_SONG_URL;
    if (nextUrl === this.activeMp3Url && this.audioEl) return;

    const wasPlayingMp3 = this.isPlaying && this.trackIndex === 1;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    this.activeMp3Url = nextUrl;

    if (wasPlayingMp3) {
      const audio = this.ensureAudioEl();
      void audio.play().catch(() => {
        this.isPlaying = false;
        this.notify();
      });
    }
  }

  private switchToTrack(nextIndex: 0 | 1, restartFromBeginning: boolean): void {
    // Pause whichever track is currently playing
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore pause errors
      }
    }

    this.trackIndex = nextIndex === 0 && this.ytFailed ? 1 : nextIndex;

    if (!this.isPlaying) {
      this.notify();
      return;
    }

    if (this.trackIndex === 0) {
      if (this.ytReady && this.ytPlayer) {
        try {
          if (restartFromBeginning) this.ytPlayer.seekTo(0, true);
          this.ytPlayer.unMute();
          this.ytPlayer.setVolume(80);
          this.ytPlayer.playVideo();
        } catch {
          this.fallbackToMp3();
          return;
        }
      } else {
        this.pendingYtPlay = true;
        this.preload();
      }
    } else {
      const audio = this.ensureAudioEl();
      if (restartFromBeginning) audio.currentTime = 0;
      void audio.play().catch(() => {
        this.isPlaying = false;
        this.notify();
      });
    }

    this.notify();
  }

  public start(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.isPlaying) return true;

    this.isPlaying = true;
    this.preload();

    if (this.trackIndex === 0 && !this.ytFailed) {
      if (this.ytReady && this.ytPlayer) {
        try {
          this.ytPlayer.unMute();
          this.ytPlayer.setVolume(80);
          this.ytPlayer.playVideo();
        } catch {
          this.fallbackToMp3();
        }
      } else {
        this.pendingYtPlay = true;
      }
    } else {
      this.trackIndex = 1;
      const audio = this.ensureAudioEl();
      void audio.play().catch(() => {
        this.isPlaying = false;
        this.notify();
      });
    }

    this.notify();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    this.pendingYtPlay = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore pause errors
      }
    }
    this.notify();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public nextTrack(): void {
    const next: 0 | 1 = this.trackIndex === 0 ? 1 : 0;
    if (!this.isPlaying) {
      this.isPlaying = true;
    }
    this.switchToTrack(next, true);
  }

  private playTone(freq: number, duration: number, volume: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  public playChime(): void {
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      window.setTimeout(() => this.playTone(freq, 0.45, 0.04), idx * 80);
    });
  }

  public playSoftClick(): void {
    this.playTone(440, 0.12, 0.025);
  }
}

export const cinemaAudio = new BirthdayAudioEngine();

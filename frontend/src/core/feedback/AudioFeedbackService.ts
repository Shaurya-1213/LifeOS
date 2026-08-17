import { Platform } from 'react-native';
import { useFeedbackPreferenceStore } from './FeedbackPreferenceStore';

export class AudioFeedbackService {
  private static audioCtx: any = null;

  private static getAudioContext() {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      if (!this.audioCtx) {
        const AudioCtxClass = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtxClass) {
          this.audioCtx = new AudioCtxClass();
        }
      }
    }
    return this.audioCtx;
  }

  private static playTone(frequency: number, durationMs: number, type: OscillatorType = 'sine') {
    const { soundEnabled } = useFeedbackPreferenceStore.getState();
    if (!soundEnabled) return;

    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + durationMs / 1000);
    } catch {
      // Audio playback soft fail
    }
  }

  static notification() {
    this.playTone(520, 150);
  }

  static success() {
    this.playTone(660, 100);
    setTimeout(() => this.playTone(880, 150), 100);
  }

  static warning() {
    this.playTone(340, 200, 'triangle');
  }

  static error() {
    this.playTone(280, 120, 'sawtooth');
    setTimeout(() => this.playTone(200, 180, 'sawtooth'), 120);
  }

  static reminder() {
    this.playTone(440, 120);
    setTimeout(() => this.playTone(587, 180), 120);
  }

  static syncConflict() {
    this.playTone(300, 250, 'triangle');
  }
}

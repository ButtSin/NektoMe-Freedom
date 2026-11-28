import type { EasingFunction } from './TimingFunction';

interface AnimationOptions {
  timing: EasingFunction;
  draw: (percent: number) => void;
  duration: number;
  onEnd?: () => void;
}

class Animation {
  private readonly _timing: EasingFunction;
  private readonly _draw: (percent: number) => void;
  private readonly _duration: number;
  private readonly _onEnd?: () => void;

  private _cancelled = false;
  private _animationId: number | null = null;

  constructor({ timing, draw, duration, onEnd }: AnimationOptions) {
    this._timing = timing;
    this._draw = draw;
    this._duration = duration;
    this._onEnd = onEnd;
  }

  animate = () => {
    if (this._animationId !== null) return;

    const start = performance.now();

    const animateStep = (time: number) => {
      if (this._cancelled) {
        this._animationId = null;

        return;
      }

      const timeFraction = (time - start) / this._duration;

      const progress = this._timing(timeFraction);

      this._draw(progress);

      if (timeFraction < 1) {
        this._animationId = requestAnimationFrame(animateStep);
      } else {
        this._draw(this._timing(1));
        this._onEnd?.();
        this._animationId = null;
      }
    };

    this._animationId = requestAnimationFrame(animateStep);
  };

  cancel = () => {
    this._cancelled = true;

    if (this._animationId === null) return;
    cancelAnimationFrame(this._animationId);
    this._animationId = null;
  };

  enable = () => {
    this._cancelled = false;
  };
}

export { Animation };

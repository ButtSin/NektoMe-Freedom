type EasingFunction = (timeFraction: number) => number;

class TimingFunction {
  private readonly _timingFunctions: EasingFunction[];

  constructor() {
    this._timingFunctions = [this.linear, this.quad];
  }

  linear: EasingFunction = (timeFraction) => {
    return timeFraction;
  };

  quad: EasingFunction = (timeFraction) => {
    return Math.pow(timeFraction, 2);
  };

  makeEaseOut = (timing: EasingFunction): EasingFunction => {
    return (timeFraction: number): number => {
      return 1 - timing(1 - timeFraction);
    };
  };

  getRandomTimingFunction(): EasingFunction {
    const timingFn =
      this._timingFunctions[Math.floor(Math.random() * this._timingFunctions.length)] ??
      this.linear;

    if (Math.round(Math.random())) {
      return timingFn;
    }

    return this.makeEaseOut(timingFn);
  }
}

export { TimingFunction };
export type { EasingFunction };

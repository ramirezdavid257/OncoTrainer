export class RateLimiter {
  private lastCallTime = 0;
  private minIntervalMs: number;

  constructor(requestsPerSecond = 3) {
    this.minIntervalMs = Math.ceil(1000 / requestsPerSecond);
  }

  async acquire(): Promise<void> {
    const now = Date.now();
    const elapsed = now - this.lastCallTime;
    if (elapsed < this.minIntervalMs) {
      const waitTime = this.minIntervalMs - elapsed;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
    this.lastCallTime = Date.now();
  }
}

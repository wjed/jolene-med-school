// Round tick steps: 1, 2, 2.5, or 5 times a power of ten.
export function niceStep(range, count) {
  const raw = range / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const scaled = raw / magnitude;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10;
  return step * magnitude;
}

// Evenly spaced round ticks that cover min to max.
export function makeTicks(min, max, count = 4) {
  const low = max - min < 1e-9 ? min - 1 : min;
  const step = niceStep(max - low, count);
  const ticks = [];
  for (let value = Math.floor(low / step) * step; value < max + step - 1e-9; value += step) {
    ticks.push(Math.round(value * 1000) / 1000);
  }
  return ticks;
}

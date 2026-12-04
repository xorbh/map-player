// Measures a voice recording so it can be played back tidily, without changing the file:
// where the speaking starts and ends (to skip the quiet before and after), and how much
// louder or softer to play it so every note sounds about as loud as the others.
// Used when someone records (js/voices.js) and on the admin page (js/admin.js).
//
//   const m = await Atlas.measureVoice(blob)
//   m = { start: 1.2, end: 9.6, gain: 1.6, length: 10.4 }   seconds, and a volume multiplier
//   start is 0 and end is null when there is nothing worth skipping; m is null when the
//   recording can't be read or is silent.
(() => {
  'use strict';

  const WINDOW = 0.02;        // listen in slices of a fiftieth of a second
  const TARGET = 0.09;        // how loud speech should be (about -21 dB), the same for every note
  const LEAD = 0.15;          // keep a breath before the first word
  const TAIL = 0.35;          // and let the last word ring out

  window.Atlas.measureVoice = async function measureVoice(blob) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx || !blob) return null;
    const ctx = new Ctx();
    try {
      const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
      const data = buf.getChannelData(0);
      const size = Math.max(1, Math.round(buf.sampleRate * WINDOW));
      const n = Math.floor(data.length / size);
      if (n < 15) return null;

      // How loud each slice is, and the loudest single moment.
      const level = new Float32Array(n);
      let peak = 0;
      for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let j = i * size, e = j + size; j < e; j++) {
          const v = data[j];
          sum += v * v;
          if (v > peak) peak = v; else if (-v > peak) peak = -v;
        }
        level[i] = Math.sqrt(sum / size);
      }

      // Speech is anything well above the room's hum and not far below the loud parts.
      const sorted = Float32Array.from(level).sort();
      const loud = sorted[Math.floor(n * 0.95)];
      const hum = sorted[Math.floor(n * 0.1)];
      if (loud < 0.003) return null;   // nobody spoke
      const threshold = Math.min(loud * 0.5, Math.max(0.006, loud * 0.12, hum * 2));
      const speaking = (i) => level[i] >= threshold;
      // A click or a cough is one or two slices; speech keeps going.
      const sustained = (i, dir) => {
        let hits = 0;
        for (let k = 0; k < 6; k++) { const j = i + k * dir; if (j >= 0 && j < n && speaking(j)) hits++; }
        return hits >= 4;
      };
      let first = 0;
      while (first < n && !(speaking(first) && sustained(first, 1))) first++;
      if (first >= n) return null;
      let last = n - 1;
      while (last > first && !(speaking(last) && sustained(last, -1))) last--;

      const length = buf.duration;
      let start = Math.max(0, first * WINDOW - LEAD);
      let end = Math.min(length, (last + 1) * WINDOW + TAIL);
      if (start < 0.25) start = 0;              // not worth skipping
      if (length - end < 0.4) end = null;

      // Volume: bring the speaking parts to the same loudness, without clipping the loudest moment.
      let sum = 0, count = 0;
      for (let i = first; i <= last; i++) if (speaking(i)) { sum += level[i] * level[i]; count++; }
      const speech = Math.sqrt(sum / Math.max(1, count));
      let gain = speech > 0 ? TARGET / speech : 1;
      if (peak > 0) gain = Math.min(gain, 0.97 / peak);
      gain = Math.min(4, Math.max(0.5, gain));

      const round = (v) => Math.round(v * 100) / 100;
      return { start: round(start), end: end == null ? null : round(end), gain: round(gain), length: round(length) };
    } catch {
      return null;
    } finally {
      ctx.close().catch(() => {});
    }
  };
})();

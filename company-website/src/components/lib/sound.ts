import { Howl, Howler } from "howler";

/**
 * Generates clean PCM WAV data URLs in memory and plays them via Howler.js.
 * - Ambient futuristic synth loop (warm pentatonic pad chords, seamless loop)
 * - Crisp interactive UI click / chime / robot wave greeting tones
 */
function encodeWavDataUri(samples: Float32Array, sampleRate: number): string {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  function writeStr(offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  }

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: "audio/wav" });
  return URL.createObjectURL(blob);
}

function createToneWav(
  notes: { freq: number; start: number; dur: number; amp: number }[],
  totalSec: number,
  sampleRate = 22050
): string {
  const len = Math.floor(totalSec * sampleRate);
  const data = new Float32Array(len);

  for (const n of notes) {
    const sIdx = Math.floor(n.start * sampleRate);
    const eIdx = Math.min(len, Math.floor((n.start + n.dur) * sampleRate));
    for (let i = sIdx; i < eIdx; i++) {
      const t = (i - sIdx) / sampleRate;
      const env = Math.sin(Math.min(1, t / 0.015) * (Math.PI / 2)) *
        Math.exp((-t / n.dur) * 3.8);
      data[i] +=
        (Math.sin(2 * Math.PI * n.freq * t) +
          0.25 * Math.sin(4 * Math.PI * n.freq * t)) *
        env *
        n.amp;
    }
  }
  return encodeWavDataUri(data, sampleRate);
}

function createAmbientLoopWav(): string {
  const sampleRate = 22050;
  const totalSec = 8.0;
  const len = Math.floor(totalSec * sampleRate);
  const data = new Float32Array(len);

  // Calm futuristic Cmaj9 -> Fmaj7 ambient synth progression
  const chords = [
    { start: 0, dur: 4, freqs: [130.81, 196.0, 246.94, 293.66, 392.0] },
    { start: 4, dur: 4, freqs: [174.61, 220.0, 261.63, 329.63, 392.0] },
  ];

  for (const chord of chords) {
    const sIdx = Math.floor(chord.start * sampleRate);
    const eIdx = Math.min(len, Math.floor((chord.start + chord.dur) * sampleRate));
    for (let i = sIdx; i < eIdx; i++) {
      const localT = (i - sIdx) / sampleRate;
      const norm = localT / chord.dur;
      const fade = Math.sin(norm * Math.PI); // smooth loopable swell
      let sum = 0;
      for (let fIdx = 0; fIdx < chord.freqs.length; fIdx++) {
        const f = chord.freqs[fIdx];
        const lfo = 1 + 0.002 * Math.sin(2 * Math.PI * 0.4 * localT + fIdx);
        sum += Math.sin(2 * Math.PI * f * lfo * localT);
      }
      data[i] += (sum / chord.freqs.length) * fade * 0.14;
    }
  }

  // Gentle soft bell arpeggio sparkles
  const arps = [523.25, 659.25, 783.99, 987.77, 659.25, 783.99, 587.33, 523.25];
  arps.forEach((freq, idx) => {
    const start = idx * 1.0 + 0.2;
    const sIdx = Math.floor(start * sampleRate);
    const eIdx = Math.min(len, Math.floor((start + 0.85) * sampleRate));
    for (let i = sIdx; i < eIdx; i++) {
      const t = (i - sIdx) / sampleRate;
      const env = Math.sin(Math.min(1, t / 0.02) * (Math.PI / 2)) * Math.exp(-t * 4.2);
      data[i] += Math.sin(2 * Math.PI * freq * t) * env * 0.06;
    }
  });

  return encodeWavDataUri(data, sampleRate);
}

let clickHowl: Howl | null = null;
let waveHowl: Howl | null = null;
let musicHowl: Howl | null = null;

function ensureSounds() {
  if (typeof window === "undefined") return;
  if (!clickHowl) {
    clickHowl = new Howl({
      src: [
        createToneWav([{ freq: 660, start: 0, dur: 0.11, amp: 0.22 }], 0.12),
      ],
      format: ["wav"],
      volume: 0.35,
    });
  }
  if (!waveHowl) {
    waveHowl = new Howl({
      src: [
        createToneWav(
          [
            { freq: 523.25, start: 0.0, dur: 0.14, amp: 0.22 },
            { freq: 659.25, start: 0.08, dur: 0.16, amp: 0.22 },
            { freq: 783.99, start: 0.16, dur: 0.24, amp: 0.24 },
          ],
          0.45
        ),
      ],
      format: ["wav"],
      volume: 0.4,
    });
  }
  if (!musicHowl) {
    musicHowl = new Howl({
      src: [createAmbientLoopWav()],
      format: ["wav"],
      loop: true,
      volume: 0.28,
    });
  }
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  ensureSounds();
  clickHowl?.play();
}

export function playRobotWaveSound(enabled: boolean) {
  if (!enabled) return;
  ensureSounds();
  waveHowl?.play();
}

export function toggleAmbientMusic(shouldPlay: boolean) {
  ensureSounds();
  if (!musicHowl) return;
  if (shouldPlay) {
    if (!musicHowl.playing()) {
      musicHowl.fade(0, 0.28, 600);
      musicHowl.play();
    }
  } else {
    musicHowl.pause();
  }
}

export function setGlobalMute(muted: boolean) {
  Howler.mute(muted);
}

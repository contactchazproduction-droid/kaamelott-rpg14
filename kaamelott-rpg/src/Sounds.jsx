// Effets sonores synthétisés via Web Audio API — aucun fichier à charger
let ctx = null;
let soundEnabled = false;

function getCtx() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  }
  return ctx;
}

export function enableSounds() {
  soundEnabled = true;
  getCtx();
}
export function disableSounds() { soundEnabled = false; }
export function isSoundEnabled() { return soundEnabled; }

function tone(freq, dur, type = "sine", vol = 0.15, delay = 0) {
  const c = getCtx();
  if (!c || !soundEnabled) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain); gain.connect(c.destination);
  osc.type = type;
  osc.frequency.value = freq;
  const t = c.currentTime + delay;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.start(t);
  osc.stop(t + dur);
}

function noise(dur, vol = 0.1, delay = 0) {
  const c = getCtx();
  if (!c || !soundEnabled) return;
  const bufferSize = c.sampleRate * dur;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  const src = c.createBufferSource();
  const gain = c.createGain();
  src.buffer = buffer;
  src.connect(gain); gain.connect(c.destination);
  gain.gain.value = vol;
  src.start(c.currentTime + delay);
}

export const SFX = {
  sword: () => { noise(0.15, 0.12); tone(800, 0.08, "sawtooth", 0.08); tone(400, 0.12, "square", 0.06, 0.02); },
  hit: () => { noise(0.2, 0.15); tone(120, 0.15, "square", 0.1); },
  crit: () => { tone(600, 0.1, "square", 0.12); tone(900, 0.1, "square", 0.12, 0.08); tone(1200, 0.15, "square", 0.12, 0.16); },
  fail: () => { tone(300, 0.2, "sawtooth", 0.1); tone(150, 0.3, "sawtooth", 0.1, 0.1); },
  dice: () => { for (let i = 0; i < 5; i++) noise(0.04, 0.06, i * 0.06); },
  click: () => { tone(600, 0.05, "sine", 0.08); },
  page: () => { noise(0.12, 0.05); },
  coin: () => { tone(988, 0.08, "sine", 0.1); tone(1319, 0.12, "sine", 0.1, 0.06); },
  heal: () => { tone(523, 0.1, "sine", 0.1); tone(659, 0.1, "sine", 0.1, 0.08); tone(784, 0.15, "sine", 0.1, 0.16); },
  victory: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, "triangle", 0.12, i * 0.12)); },
  defeat: () => { [400, 350, 300, 200].forEach((f, i) => tone(f, 0.25, "sawtooth", 0.1, i * 0.15)); },
  unlock: () => { tone(440, 0.1, "triangle", 0.1); tone(587, 0.1, "triangle", 0.1, 0.1); tone(880, 0.2, "triangle", 0.12, 0.2); },
};

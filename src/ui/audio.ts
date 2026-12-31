// AudioBufferSourceNode repeats on the audio clock, independent of UI frames.
let context: AudioContext | undefined;
let voice: { node: AudioBufferSourceNode; gain: GainNode } | undefined;
let current: string | null = null;
let level = 0;
const buffers = new Map<string, Promise<AudioBuffer>>();
const click = new Audio("/assets/click.mp3");
// Seconds of music in each loop. The files have 480 ms of guard audio on each
// side. originals/score.mjs writes all of them except campus.
const loops: Record<string, number> = {
  campus: 48,
  club: (96 * 60) / 116,
  evening: (64 * 60) / 76,
  festival: (96 * 60) / 126,
  rivalry: (96 * 60) / 132,
  tender: (64 * 60) / 72,
  blue: (64 * 60) / 66,
  stage: (96 * 60) / 108,
  beach: (96 * 60) / 122,
};

export function enableAudio() {
  context ??= new AudioContext();
  if (context.state === "suspended") void context.resume();
}

async function load(ctx: AudioContext, name: string) {
  const response = await fetch("/assets/" + name + ".mp3");
  if (!response.ok) throw Error("Audio unavailable: " + name);
  const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
  if (name === "airport") {
    // Blend the ambient tail into the opening, then loop from that overlap.
    const overlap = buffer.sampleRate;
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < overlap; i++) {
        const pos = data.length - overlap + i;
        const angle = ((i / overlap) * Math.PI) / 2;
        data[pos] = data[pos] * Math.cos(angle) + data[i] * Math.sin(angle);
      }
    }
  }
  return buffer;
}

// Changing the name cross-fades to the new piece.
export async function playBackground(name: string | null, volume: number) {
  const ctx = context;
  if (!ctx) return;
  level = volume;
  if (current === name) {
    voice?.gain.gain.setTargetAtTime(volume, ctx.currentTime, 0.025);
    return;
  }
  current = name;
  voice?.gain.gain.cancelScheduledValues(ctx.currentTime);
  voice?.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.45);
  voice?.node.stop(ctx.currentTime + 3);
  voice = undefined;
  if (!name) return;
  if (!buffers.has(name)) buffers.set(name, load(ctx, name));
  try {
    const buffer = await buffers.get(name)!;
    if (current !== name || voice) return;
    const node = ctx.createBufferSource();
    const gain = ctx.createGain();
    const length = loops[name];
    node.buffer = buffer;
    node.loop = true;
    node.loopStart = length ? (buffer.duration - length) / 2 : 1;
    node.loopEnd = length ? node.loopStart + length : buffer.duration;
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(level, ctx.currentTime, 0.5);
    node.connect(gain).connect(ctx.destination);
    node.start(0, node.loopStart);
    voice = { node, gain };
  } catch (error) {
    buffers.delete(name);
    if (current === name) current = null;
    console.warn(error);
  }
}
export function playClick(volume: number) {
  click.volume = volume;
  click.currentTime = 0;
  void click.play().catch(() => {});
}

// AudioBufferSourceNode repeats on the audio clock, independent of UI frames.
export type Ambience = "airport" | "campus";
let context: AudioContext | undefined;
let output: GainNode;
let source: AudioBufferSourceNode | undefined;
let current: Ambience | null = null;
const buffers = new Map<Ambience, Promise<AudioBuffer>>();
const click = new Audio("/assets/click.mp3");

export function enableAudio() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = 0;
    output.connect(context.destination);
  }
  if (context.state === "suspended") void context.resume();
}

async function load(ctx: AudioContext, name: Ambience) {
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

export async function playBackground(name: Ambience | null, volume: number) {
  const ctx = context;
  if (!ctx) return;
  output.gain.setTargetAtTime(volume, ctx.currentTime, 0.025);
  if (current === name) return;
  current = name;
  source?.stop();
  source = undefined;
  if (!name) return;
  if (!buffers.has(name)) buffers.set(name, load(ctx, name));
  try {
    const buffer = await buffers.get(name)!;
    if (current !== name || source) return;
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    node.loop = true;
    // The music has 480 ms of guard audio on each side of its 16 bars.
    node.loopStart = name === "campus" ? (buffer.duration - 48) / 2 : 1;
    node.loopEnd = name === "campus" ? node.loopStart + 48 : buffer.duration;
    node.connect(output);
    node.start(0, node.loopStart);
    source = node;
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

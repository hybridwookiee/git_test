import { int16ToFloat, resampleLinear } from "./pcm";

export class StreamPlayback {
  private context: AudioContext | null = null;
  private node: AudioWorkletNode | null = null;
  private sourceRate = 48000;
  private gain: GainNode | null = null;

  async start(): Promise<void> {
    this.context = new AudioContext();
    await this.context.audioWorklet.addModule("/worklets/pcm-playback-processor.js");
    this.node = new AudioWorkletNode(this.context, "pcm-playback-processor");
    this.gain = this.context.createGain();
    this.gain.gain.value = 1;
    this.node.connect(this.gain);
    this.gain.connect(this.context.destination);
    if (this.context.state === "suspended") {
      await this.context.resume();
    }
  }

  setSourceRate(rate: number): void {
    if (rate > 0) this.sourceRate = rate;
  }

  setVolume(value: number): void {
    if (this.gain) this.gain.gain.value = Math.max(0, Math.min(1, value));
  }

  push(int16: Int16Array): Float32Array {
    if (!this.context || !this.node) return new Float32Array(0);
    const asFloat = int16ToFloat(int16);
    const resampled = resampleLinear(asFloat, this.sourceRate, this.context.sampleRate);
    this.node.port.postMessage(resampled, [resampled.buffer]);
    return asFloat;
  }

  async stop(): Promise<void> {
    this.node?.disconnect();
    this.gain?.disconnect();
    await this.context?.close().catch(() => undefined);
    this.node = null;
    this.gain = null;
    this.context = null;
  }
}

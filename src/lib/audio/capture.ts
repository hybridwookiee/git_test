import { floatToInt16, rms } from "./pcm";

export class MicCapture {
  private context: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private node: AudioWorkletNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private mute: GainNode | null = null;

  async start(onFrame: (pcm: Int16Array, sampleRate: number, level: number) => void): Promise<number> {
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        channelCount: 1,
      },
      video: false,
    });
    this.context = new AudioContext();
    await this.context.audioWorklet.addModule("/worklets/pcm-capture-processor.js");
    this.source = this.context.createMediaStreamSource(this.stream);
    this.node = new AudioWorkletNode(this.context, "pcm-capture-processor");
    this.mute = this.context.createGain();
    this.mute.gain.value = 0;
    this.node.port.onmessage = (event: MessageEvent<Float32Array>) => {
      const frame = event.data;
      if (!frame?.length || !this.context) return;
      onFrame(floatToInt16(frame), this.context.sampleRate, rms(frame));
    };
    this.source.connect(this.node);
    this.node.connect(this.mute);
    this.mute.connect(this.context.destination);
    if (this.context.state === "suspended") {
      await this.context.resume();
    }
    return this.context.sampleRate;
  }

  async stop(): Promise<void> {
    this.node?.port.close();
    this.node?.disconnect();
    this.source?.disconnect();
    this.mute?.disconnect();
    this.stream?.getTracks().forEach((track) => track.stop());
    await this.context?.close().catch(() => undefined);
    this.node = null;
    this.source = null;
    this.mute = null;
    this.stream = null;
    this.context = null;
  }
}

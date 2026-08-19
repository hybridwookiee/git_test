class PcmPlaybackProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.capacity = sampleRate * 4;
    this.buffer = new Float32Array(this.capacity);
    this.read = 0;
    this.write = 0;
    this.size = 0;
    this.port.onmessage = (event) => {
      const incoming = event.data;
      if (!(incoming instanceof Float32Array)) return;
      for (let i = 0; i < incoming.length; i += 1) {
        if (this.size >= this.capacity) {
          this.read = (this.read + 1) % this.capacity;
          this.size -= 1;
        }
        this.buffer[this.write] = incoming[i];
        this.write = (this.write + 1) % this.capacity;
        this.size += 1;
      }
    };
  }

  process(_inputs, outputs) {
    const out = outputs[0][0];
    for (let i = 0; i < out.length; i += 1) {
      if (this.size > 0) {
        out[i] = this.buffer[this.read];
        this.read = (this.read + 1) % this.capacity;
        this.size -= 1;
      } else {
        out[i] = 0;
      }
    }
    this.port.postMessage({ buffered: this.size / sampleRate });
    return true;
  }
}

registerProcessor("pcm-playback-processor", PcmPlaybackProcessor);

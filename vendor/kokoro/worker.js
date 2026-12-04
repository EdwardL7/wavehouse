// Runs the Kokoro reading voice (Apache-2.0) in the background so the app stays smooth.
// The voice model (~90 MB) downloads once from Hugging Face and is then kept on this device.
import { KokoroTTS, env } from './kokoro.web.js';
env.wasmPaths = new URL('./', import.meta.url).href;
let tts, loading;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'load') {
      loading = loading || KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
        dtype: data.dtype || 'q8', device: data.device || 'wasm',
        progress_callback: (p) => { if (p.status === 'progress' && /onnx/.test(p.file || '')) self.postMessage({ type: 'progress', pct: p.progress || 0 }); },
      });
      tts = await loading;
      self.postMessage({ type: 'ready', device: data.device || 'wasm' });
    } else if (data.type === 'gen') {
      if (!tts) tts = await loading;
      const a = await tts.generate(data.text, { voice: data.voice, speed: data.speed || 1 });
      const pcm = a.audio;
      self.postMessage({ type: 'audio', id: data.id, pcm, sr: a.sampling_rate }, [pcm.buffer]);
    }
  } catch (e) {
    loading = null;
    self.postMessage({ type: 'error', id: data.id, msg: String(e && e.message || e) });
  }
};

# Studio voice files

- `kokoro.web.js`: kokoro-js 1.2.1 (Apache-2.0, see LICENSE), which bundles Transformers.js 3.5.1 (Apache-2.0) and phonemizer (Apache-2.0).
- `ort-wasm-simd-threaded.jsep.mjs` / `.wasm`: ONNX Runtime Web, copied from @huggingface/transformers 3.5.1 (MIT, Microsoft).
- `worker.js`: Wavehouse's own code that runs the voice in the background.
- The voice model, onnx-community/Kokoro-82M-v1.0-ONNX (Apache-2.0), is downloaded from Hugging Face the first time the Studio voice is used and cached on the device.

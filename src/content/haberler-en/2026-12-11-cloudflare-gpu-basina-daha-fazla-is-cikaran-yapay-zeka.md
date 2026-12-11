---
ref: "2026-12-11-cloudflare-gpu-basina-daha-fazla-is-cikaran-yapay-zeka"
slug: "cloudflare-open-sources-infire-ai-engine-that-squeezes-more"
title: "Cloudflare open-sources Infire, AI engine that squeezes more work from each GPU"
spot: "Cloudflare has released Infire, its inference engine written in Rust, under the Apache 2.0 license. The company says the engine outperforms SGLang in its own tests but lags in supporting new models."
whyItMatters: "A major infrastructure company is moving away from its own engine toward open-source engines, showing how hard it is for a single team to keep up with new models."
keyPoints:
  - "Cloudflare has released Infire, its Rust-based inference engine, under the Apache 2.0 license."
  - "The company says Infire processes prompts up to 44% faster than SGLang."
  - "New deployments will use SGLang and vLLM instead of Infire."
byNumbers:
  - value: "up to 44%"
    label: "faster prompt processing than SGLang"
  - value: "up to 14%"
    label: "faster response generation than SGLang"
---

Cloudflare has released Infire, its Rust-based inference engine for running AI models, as open source. The code is available under the Apache 2.0 license and is offered as a research reference rather than a production-ready product.

The company wrote Infire to extract more throughput from each GPU and thus use fewer GPUs. It first showed the engine in August 2025, when Workers AI was running Meta's Llama 3.1 8B model.

According to Cloudflare's results, Infire processed prompts up to 44% faster and generated responses up to 14% faster than SGLang on the Kimi K2.7 Code model. The tests used machines with eight Nvidia H200 chips each and a large number of concurrent requests. The engine can run prompt processing and response generation on separate servers; when Workers AI adopted this setup, the time per word on the slowest responses dropped by about threefold.

The company acknowledges that Infire has fallen a generation behind in supporting newer models. Moonshot's Kimi K3.1 Pro weights were published while Cloudflare was preparing its post, and they are far larger than the Kimi version Infire supports. Cloudflare will not use Infire for new deployments; it will build on the open-source SGLang and vLLM engines and focus on agents and their supporting tools.

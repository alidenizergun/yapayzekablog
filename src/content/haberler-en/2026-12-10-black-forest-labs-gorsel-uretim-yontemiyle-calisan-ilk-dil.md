---
ref: "2026-12-10-black-forest-labs-gorsel-uretim-yontemiyle-calisan-ilk-dil"
slug: "black-forest-labs-releases-flung-8b-its-first"
title: "Black Forest Labs releases Flung 8B, its first language model built on image-generation methods"
spot: "Black Forest Labs has released Flung 8B, an 8-billion-parameter model that applies the noise-based generation technique from its Flux image models to text. Rather than writing words one at a time, the model shapes blocks of text as a whole."
whyItMatters: "Diffusion, the method widely used in image generation, is still being tested in language models. Flung trails autoregressive models for now, but it offers a fast alternative architecture."
keyPoints:
  - "Flung 8B is Black Forest Labs' first language model and has 8 billion parameters."
  - "The model generates text from noise in blocks of 128 tokens."
  - "The model has been made available to researchers on Hugging Face."
byNumbers:
  - value: "8 billion"
    label: "Model parameter count"
  - value: "6.5 tokens"
    label: "Output per pass in the fastest setting"
  - value: "97% to 34%"
    label: "Wrong-answer rate on a knowledge test"
---

Black Forest Labs has released Flung 8B, its first language model. The name draws on Flux and the word 'language.' The model applies the company's approach from its Flux image generators to text: it starts from noise and gradually cleans it up to reveal the text.

Traditional models write words one at a time from left to right, while Flung works on multiple positions at once. It generates text in blocks of 128 tokens and can also revise tokens it has already written. In its fastest setting, it produces an average of 6.5 tokens per pass. The model was trained from scratch on roughly one trillion tokens of open data; only the tokenizer from Qwen3 was taken from an outside source.

According to the company, Flung matches or outperforms similarly sized open diffusion models such as LLaDA on math, coding and instruction-following tests. However, autoregressive models such as OLMo 3 7B still lead by a clear margin. Using reinforcement learning, the wrong-answer rate on a knowledge test fell from 97% to 34%.

The model is now available to researchers on Hugging Face.

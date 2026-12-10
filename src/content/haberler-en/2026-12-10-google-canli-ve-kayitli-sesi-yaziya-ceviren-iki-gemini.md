---
ref: "2026-12-10-google-canli-ve-kayitli-sesi-yaziya-ceviren-iki-gemini"
slug: "google-releases-two-gemini-transcribe-models-for-live"
title: "Google releases two Gemini Transcribe models for live and recorded speech"
spot: "Google has released Gemini Transcribe Live 1 for phone calls and Gemini Transcribe 1 for recorded audio. The models support 88 and 93 languages, respectively, and Transcribe 1 can process recordings of up to eight hours."
whyItMatters: "Noise-resistant, low-latency transcription is a critical component for voice agents and call centers. By opening it to developers and to YouTube captions, Google is bringing it to a much broader market."
keyPoints:
  - "Live 1 is designed for live phone calls, and Transcribe 1 for recorded audio."
  - "Live 1 supports 88 languages and Transcribe 1 supports 93."
  - "Transcribe 1 can process recordings of up to eight hours."
whatsNext: "The gradual rollout in Chrome and Google Antigravity is ongoing."
byNumbers:
  - value: "2.6%"
    label: "Live 1 word error rate"
  - value: "2.2%"
    label: "Transcribe 1 word error rate"
  - value: "1,000"
    label: "Per-request domain-specific term limit"
photoAlt: "black and silver microphone on black stand"
---

Google announced two new speech recognition models on December 10, 2026. Gemini Transcribe Live 1 transcribes live phone calls and voice agents in a stream. Gemini Transcribe 1 processes pre-recorded audio and can handle recordings of up to eight hours. Both are speech-to-text versions of Gemini 3 Pro.

Live 1 supports 88 languages, and Transcribe 1 supports 93. Both models accept up to 1,000 domain-specific terms per request and can label the language they detect. Transcribe 1 also provides word-level timestamps. Live 1 is tuned for fast turn-taking, short responses in noisy environments, and 8 kHz compressed telephone audio.

Word error rates, based on Artificial Analysis measurements cited by Google, are as follows: 2.6% for Live 1 and 2.2% for Transcribe 1. For Gemini 3.5 Transcribe, released in August 2026, the rates are 4.0% and 2.6%, respectively. Transcribe 1 is roughly 30% faster than its predecessor.

Speaker diarization works for up to eight speakers, but only in recordings shorter than 15 minutes. The model card also notes the risk of fabricated text and variable accuracy in noisy environments or with under-resourced dialects.

The models are generally available to developers through Google AI Studio and the Gemini API, and to businesses through Gemini for business. On the consumer side, they are used in the Gemini app and in automatic captions for all YouTube videos, including Shorts. They are also rolling out gradually to Chrome and Google Antigravity. Pipecat, Agora and LiveKit are adding Live 1 to their own stacks.

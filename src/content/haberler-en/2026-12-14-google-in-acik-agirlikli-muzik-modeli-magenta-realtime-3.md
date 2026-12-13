---
ref: "2026-12-14-google-in-acik-agirlikli-muzik-modeli-magenta-realtime-3"
slug: "google-s-open-weight-music-model-magenta-realtime-3-accompanies"
title: "Google's open-weight music model Magenta RealTime 3 accompanies musicians live"
spot: "Google's Magenta team unveiled Magenta RealTime 3, an open-weight model that listens to sound from an instrument or microphone in real time and can accompany musicians. The model can run on Apple Silicon Macs without the cloud."
whyItMatters: "Most music-generating models produce ready-made tracks, but MRT3 is designed as an accompanist that responds instantly to what a musician plays. Its open-weight design lets developers and musicians test the model on their own devices."
keyPoints:
  - "Google has announced Magenta RealTime 3, an open-weight music model."
  - "The model listens to live sound and accompanies musicians in real time."
  - "It can run locally on Apple Silicon Macs without the cloud."
whatsNext: "According to the source, the model will be able to handle more complex composition structures in the future."
byNumbers:
  - value: "2.3 billion"
    label: "Parameter count of the single model"
  - value: "40 milliseconds"
    label: "Processing window"
  - value: "320 milliseconds"
    label: "How far ahead the model predicts"
photoAlt: "Musician playing a guitar on a dark stage"
---

Google's Magenta team has announced Magenta RealTime 3 (MRT3), a new open-weight music model. The model listens to a live audio stream and can accompany musicians in real time. It accepts input from an instrument, a microphone or the output of a DAW (music production software). The model adapts its harmony and rhythm to the selected musical style and role.

The previous version had two separate models with 2.4 billion and 230 million parameters. The new version runs as a single 2.3 billion parameter model and keeps the 40-millisecond processing window. To overcome latency, the model predicts 320 milliseconds ahead, so it does not need an external metronome.

## Runs locally

Using an open-source C++/MLX streaming engine, the model can run on Mac computers with Apple Silicon processors without a cloud server. Techniques such as 8-bit quantization and single-pass distillation are used to improve speed and memory use.

## Developed with musicians

The model was also tested with Grammy-winning artists. Initially, the model imitated the musician too closely; adjustments have made the interaction more reciprocal. According to the source, the model will be able to handle more complex composition structures in the future.

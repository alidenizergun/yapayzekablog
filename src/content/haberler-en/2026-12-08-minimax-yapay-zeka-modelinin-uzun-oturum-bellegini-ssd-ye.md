---
ref: "2026-12-08-minimax-yapay-zeka-modelinin-uzun-oturum-bellegini-ssd-ye"
slug: "minimax-open-sources-mflashkv-which-moves-ai-model-session"
title: "MiniMax open-sources MFlashKV, which moves AI model session memory to SSDs"
spot: "MiniMax has open-sourced MFlashKV, a component that keeps long conversation histories for its M4 model on SSDs instead of expensive high-bandwidth memory. The company says the speed loss remains very small."
whyItMatters: "HBM is scarce and expensive, so shifting the cache to SSDs could lower the cost of long AI agent sessions. The figures are based on MiniMax's own tests."
keyPoints:
  - "MiniMax open-sourced MFlashKV, which it uses in M4, under an MIT license."
  - "The SSD-based setup reached 99.3% of the speed of the HBM-only setup."
  - "The system supports Nvidia accelerators and Huawei's Ascend platform."
byNumbers:
  - value: "99.3%"
    label: "Data processing speed relative to the HBM-based setup"
  - value: "768"
    label: "Concurrent sessions in the test"
  - value: "$1.25"
    label: "Estimated cost per gigabyte of SSD storage"
  - value: "$220"
    label: "Estimated cost per gigabyte of HBM"
photoAlt: "a cell phone is next to a memory card"
---

MiniMax has open-sourced MFlashKV, an infrastructure component it uses in its M4 model. The component stores long-context inference data on SSDs instead of keeping it in expensive high-bandwidth memory (HBM) on the accelerator.

The approach is aimed especially at long-running AI agent sessions. In these sessions, conversation history takes up most of the accelerator's memory and limits the number of requests that can be processed at the same time.

The system selects the cache blocks the model will need two layers later in advance and retrieves them from the SSD while computation continues. In a replay test with 768 concurrent sessions, the SSD-backed setup reached 99.3% of the data processing speed of the configuration that uses only HBM. Median time to output per token was 14.2 milliseconds in both setups.

MiniMax estimates the cost of SSD storage at $1.25 per gigabyte and HBM at $220 per gigabyte. The application is MIT-licensed and supports Nvidia accelerators as well as Huawei's Ascend platform. The company has shared a technical report and the code.

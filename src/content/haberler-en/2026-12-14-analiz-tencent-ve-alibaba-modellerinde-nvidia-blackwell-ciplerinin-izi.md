---
ref: "2026-12-14-analiz-tencent-ve-alibaba-modellerinde-nvidia-blackwell-ciplerinin-izi"
slug: "analysis-blackwell-chip-fingerprints-found-in-tencent-and"
title: "Analysis: Blackwell chip fingerprints found in Tencent and Alibaba models"
spot: "Independent researcher Will DePue claims he found a trace specific to Nvidia Blackwell GPUs in the starting weights of new models from Tencent and Alibaba. That brings the number of Chinese labs carrying this trace to six."
whyItMatters: "The analysis offers indirect evidence of which chips Chinese models were trained on, at a time when US export controls are under debate. The author himself notes that it does not prove where or how the chips were obtained."
keyPoints:
  - "Models from six Chinese labs carry the Blackwell trace."
  - "Tencent's Hy4-flash and Alibaba's Qwen4-35B-A3B have been added to the list."
  - "The author says he has not proven where the chips were obtained."
byNumbers:
  - value: "6"
    label: "Chinese labs carrying the Blackwell trace"
  - value: "152"
    label: "Streaming multiprocessor count matching GB200/GB300"
  - value: "126,000"
    label: "Estimated Blackwell GPUs China could use worldwide"
---

In his December 12 analysis, Will DePue of Unemployment Labs argues that the models of six Chinese AI labs carry the numerical fingerprint of Nvidia Blackwell GPUs. The study is a follow-up to a previous report published in November.

According to DePue, Tencent's Hy4-flash and Alibaba's Qwen4-35B-A3B models match a layout of 152 streaming multiprocessors (SMs) found in Nvidia's GB200 or GB300 chips. The same companies' earlier models, Hy4-preview and Qwen3.8, point to Hopper-generation chips. The November report included DeepSeek, Moonshot AI, MiniMax and Ant Group.

The method works as follows: each streaming multiprocessor affects the range of random values generated when a model is first initialized, so the chip's architecture can be extracted from the weights. The author excluded DeepSeek-V4.1-Flash from the Blackwell count, saying its values reflect Nvidia's random number arithmetic rather than the chip generation.

In Alibaba's kernel performance records, 48 of 90 GPU IDs appear alongside worker names that suggest Ulanqab (40) and Shanghai (8). DePue characterizes these as regional clues, not facility inspections. The author also says he found Nvidia Mellanox networking hardware in records from Chinese operators.

DePue estimates the number of Blackwell GPUs China could use at roughly 126,000 worldwide and between 27,000 and 40,000 in mainland China. He notes that these estimates rest on assumptions that cannot be verified with records.

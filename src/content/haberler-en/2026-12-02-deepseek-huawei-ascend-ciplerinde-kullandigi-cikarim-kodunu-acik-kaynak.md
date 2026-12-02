---
ref: "2026-12-02-deepseek-huawei-ascend-ciplerinde-kullandigi-cikarim-kodunu-acik-kaynak"
slug: "deepseek-open-sources-inference-code-it-uses-to-run"
title: "DeepSeek open-sources inference code it uses to run models on Huawei Ascend chips"
spot: "DeepSeek has published the production code it uses to run its V4.1 Flash model on Huawei's Ascend chips. The code was released under the Apache 2.0 license in the DeepInfer repository."
whyItMatters: "It shows a Chinese lab running its own model at commercial scale on domestic chips, and sharing the code gives Ascend chip users a ready starting point."
keyPoints:
  - "DeepSeek has opened the production inference code it uses for V4.1 Flash on Ascend chips."
  - "The code was published in the DeepInfer repository under the Apache 2.0 license."
  - "The code also supports Nvidia's Blackwell architecture."
byNumbers:
  - value: "approximately 98,000"
    label: "Average input tokens"
  - value: "277 milliseconds"
    label: "Median time to first token"
  - value: "approximately 138"
    label: "Tokens per second per stream"
photoAlt: "Electronic circuit board with a prominent blue microchip"
---

DeepSeek has open-sourced the production inference code it uses to run its V4.1 Flash model on Huawei's Ascend chips. TechNode reported the news on December 2.

The code covers optimizations in compute kernels, communication, memory management and task scheduling. Asynchronous scheduling and components that produce structured output, such as JSON, are also among the pieces used in DeepSeek's commercial inference service.

The code was published under the Apache 2.0 license in the DeepInfer repository and also supports Nvidia's Blackwell architecture. The system already handles a substantial amount of production traffic on Ascend 950 hardware.

According to a two-hour performance summary DeepSeek shared on December 1, requests average approximately 98,000 input tokens, the median time to first token is 277 milliseconds, and generation speed is approximately 138 tokens per second per stream. Most input tokens benefited from caching. The figures relate to DeepSeek's own deployment.

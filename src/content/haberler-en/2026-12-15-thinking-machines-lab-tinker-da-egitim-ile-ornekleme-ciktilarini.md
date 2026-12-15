---
ref: "2026-12-15-thinking-machines-lab-tinker-da-egitim-ile-ornekleme-ciktilarini"
slug: "thinking-machines-lab-opens-kl0-on-tinker-matching"
title: "Thinking Machines Lab opens KL0 on Tinker, matching training and sampling outputs bit for bit"
spot: "Thinking Machines Lab has added the KL0 feature to Tinker, its model development platform. The training and sampling sides now produce bit-for-bit identical results on the same inputs, and there is no extra charge on most supported models."
whyItMatters: "In reinforcement learning, training and sampling producing different results created uncertainty that made debugging harder. By removing that gap, KL0 helps teams more clearly separate their actual problems."
keyPoints:
  - "KL0 makes training and sampling outputs bit-for-bit identical on Tinker."
  - "There is no extra charge on most supported models."
  - "On some models with architectures such as MLA or SWA, the feature is off by default."
byNumbers:
  - value: "0.00112"
    label: "Average deviation with KL0 off for Qwen3.6-35B-A3B"
  - value: "0.00019"
    label: "Average deviation with KL0 off for Qwen3.8-27B"
  - value: "256"
    label: "Samples drawn per step in the experiments"
---

Thinking Machines Lab announced on December 14, 2026 that it has added a new feature called KL0 to Tinker, its model training platform. The feature eliminates numerical differences between the trainer and the sampler. Given the same input and the same weights, both sides produce the same probability values for every token.

According to the company, Tinker users can eliminate the mismatch between training and sampling on most supported models and do not pay an extra fee for it. The company says the impact of the feature on processing speed is negligible.

KL0 is not available on every architecture. Availability depends on a model-specific allowlist, and because of architectural features such as MLA or SWA, it is not enabled by default on some models. Thinking Machines often applies KL0 on its own side for these models as well, mainly for internal verification.

## Measurements and bugs found

In the company's concurrent reinforcement learning experiments, the average deviation with KL0 off was measured at 0.00112 for Qwen3.6-35B-A3B and 0.00019 for Qwen3.8-27B. The experiments were run on the DeepMath dataset, with rank-32 LoRA over 100 steps and 256 samples drawn per step.

The requirement for an exact match also helped the team uncover several hidden bugs: a race condition between SGLang's Mamba radix cache and its overlap scheduler, an off-by-one error in FlashAttention's sliding window interface, and precision mismatches in Inkling's LM-head outputs and in a BF16 checkpoint.

KL0 does not require zero deviation in asynchronous reinforcement learning, where policy lag is expected. For that case, Tinker offers the StableReinforce option, which addresses deliberate policy drift. Restarts and gradual updates can cause short-lived mismatches, and the company says these resolve on their own quickly.

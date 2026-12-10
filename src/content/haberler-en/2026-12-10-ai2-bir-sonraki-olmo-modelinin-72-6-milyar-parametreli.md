---
ref: "2026-12-10-ai2-bir-sonraki-olmo-modelinin-72-6-milyar-parametreli"
slug: "ai2-previews-next-olmo-model-with-72-6-billion"
title: "Ai2 previews next Olmo model with 72.6 billion parameters"
spot: "The Allen Institute for AI (Ai2) has released an early technical preview of its new Olmo model, trained with Google Cloud. The model has 72.6 billion parameters and performs on par with or better than Olmo 3 32B while using roughly 70% less training compute."
whyItMatters: "Open research organizations training large models entirely on their own data are showing that competitive results can be achieved with less computing power."
keyPoints:
  - "The new Olmo has 72.6 billion parameters in total and is a mixture-of-experts model."
  - "Pretraining was completed in 17.8 days on 3,072 TPU v4 chips."
  - "Early results show performance on par with Olmo 3 32B, using 70% less compute."
byNumbers:
  - value: "72.6 billion"
    label: "Total parameters"
  - value: "14 trillion"
    label: "Tokens used in pretraining"
  - value: "17.8 days"
    label: "Pretraining duration"
---

The Allen Institute for AI (Ai2) has shared an early technical preview of its next Olmo language model. The model was trained with Google Cloud on a single slice of 3,072 Cloud TPU v4 chips. The results were presented this week at the NeurIPS conference.

The model uses a mixture-of-experts (MoE) architecture: it has 72.6 billion parameters in total, and 4.1 billion parameters are activated for each token. Each layer routes every token to 8 of 256 experts, and there is also a shared expert that processes every token. The architecture is based on Olmo Hybrid; every eighth layer uses full attention, while the others use the linear attention method Kimi Delta Attention.

Pretraining was completed on 14 trillion tokens in 17.8 days. Of the 422 hours, 96.3% went to training steps, while 2.0% was spent recovering from unplanned restarts. According to Ai2, early results show the model performing on par with or better than Olmo 3 32B while using roughly 70% less training compute.

All pretraining was done on the same TPU slice; post-training work is still ongoing.

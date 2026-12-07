---
ref: "2026-12-08-reflection-ai-839-milyar-parametreli-yeni-modeli-beam-2"
slug: "reflection-ai-completes-pretraining-of-new-839-billion-parameter-beam"
title: "Reflection AI completes pretraining of new 839-billion-parameter Beam 2 model"
spot: "Reflection AI says it has finished pretraining Beam 2 Base, a sparse mixture-of-experts (MoE) model. The company ranks the model first among open-weight base models in its own evaluation."
whyItMatters: "The ranking is based on the company's own measurement, and rival models were scored by reconstructing their base versions. The result should therefore not be treated as definitive until an independent evaluation confirms it."
keyPoints:
  - "Beam 2 Base has 839 billion total parameters, with 39 billion active."
  - "Training used 30.7 trillion tokens."
  - "Midtraining and post-training are ongoing."
whatsNext: "Midtraining and post-training are ongoing."
byNumbers:
  - value: "839 billion"
    label: "Total parameters"
  - value: "39 billion"
    label: "Active parameters"
  - value: "30.7 trillion"
    label: "Training tokens"
  - value: "92.4%"
    label: "Training efficiency on GB300 cluster"
---

Reflection AI said it has finished pretraining Beam 2. Beam 2 Base has 839 billion total parameters; in its sparse mixture-of-experts (MoE) architecture, 39 billion parameters are active at a time. Midtraining and post-training are ongoing. Its predecessor, Beam, had 501 billion total parameters and 23 billion active parameters.

The model has 60 layers, and in each MoE layer every token is routed to 8 of 256 experts. Training used 30.7 trillion tokens at a 32,000-token context length. Validation loss was reported at 0.3823 bits per byte, compared with 0.3990 for Beam Base. The company says its compute efficiency is 2.03 times that of its predecessor.

On the infrastructure side, training efficiency on Nvidia's GB300 cluster rose from 76.9% for Beam to 92.4%. Lost progress fell from 12.0% to 2.3%. Beam 2 training had no rollbacks; Beam experienced nine.

In its own evaluation, which ranked the model first among open-weight base models, Reflection scored models that do not offer public base versions, including Kimi K3.1 Pro, Inkling 2 Small and Amazon Ergo, by fine-tuning them on pretraining-style documents. The company says a consistent and independent evaluation process is needed. The article does not address Beam 2's license or release plans.

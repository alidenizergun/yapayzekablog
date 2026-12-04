---
ref: "2026-12-04-sabi-nin-brain-llm-modeli-kafa-derisinden-alinan-beyin"
slug: "sabi-s-brain-llm-model-identifies-concepts-from-scalp-brain"
title: "Sabi's Brain-LLM model identifies concepts from scalp brain signals with 36% accuracy"
spot: "AI startup Sabi's Brain-LLM model predicts the category of concept a person sees or reads from non-invasive EEG recordings. Accuracy from a single 10-second recording is about 36%."
whyItMatters: "Decoding concepts from non-invasive EEG appears possible, but single-recording accuracy is low, and the results are figures the company itself reported."
keyPoints:
  - "Brain-LLM predicts the category of concept detected from EEG recordings."
  - "Accuracy from a single 10-second recording is about 36%."
  - "When 12 trials are combined, accuracy rises to about 76%."
byNumbers:
  - value: "About 36%"
    label: "Accuracy from a single recording"
  - value: "About 76%"
    label: "Accuracy when 12 trials are combined"
  - value: "60,000 hours"
    label: "EEG training data for the base model"
  - value: "40"
    label: "Concept categories distinguished"
photoAlt: "Doctor examining mri scans on a tablet screen"
---

AI startup Sabi has unveiled Brain-LLM, a model that can extract concepts a person perceives from electroencephalography (EEG) recordings. According to The Register's December 4, 2026 report, the system requires no implant because it takes data from electrodes placed on the scalp, and it distinguishes 40 concept categories.

The model is built on a base model trained on 60,000 hours of EEG recordings. Sabi's EEG encoder compresses brain data into a stream of 4 kilobits per second and feeds it to a language model. In concept decoding experiments, participants read text and watched videos.

From a single 10-second recording, the correct concept category is found about 36% of the time; when 12 trials are combined, that rate rises to about 76%. The output is a JSON object listing the detected features with predicted values and confidence scores. Researchers say that as electrode coverage increases, decoding becomes more detailed and accurate.

Sabi is producing hats with EEG sensors built in and aims to let users manage an AI agent by thinking about their requests. The report says it is unclear what stage these hats are at and whether the system can meaningfully manage AI. The Register also reports, citing a story from December 3, that a Qwen-based model using data from implanted electrodes judged the sentences it was thinking of to be correct about half the time.

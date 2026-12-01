---
ref: "2026-12-01-google-deepmind-kanser-ilac-arastirmalari-icin-acik-agirlikli-cellgemma"
slug: "google-deepmind-releases-open-weight-cellgemma-model-for-cancer"
title: "Google DeepMind releases open-weight CellGemma model for cancer drug research"
spot: "Google DeepMind has released CellGemma, which predicts how cells will respond to drugs and gene editing. The model can run on a workstation with a single GPU and is open under the Apache 2.0 license."
whyItMatters: "Being able to run a small, open model on a single GPU could make these simulations accessible to smaller drug research labs. The results so far rest on DeepMind's own tests."
keyPoints:
  - "CellGemma predicts how cells respond to drug and gene interventions."
  - "The model can run on a workstation with a single GPU."
  - "Weights are available on Hugging Face and Google AI Studio under the Apache 2.0 license."
byNumbers:
  - value: "More than 564 million"
    label: "Cell states used in training"
  - value: "32"
    label: "Benchmark evaluations in which it outperformed the reference"
  - value: "More than 1 million"
    label: "Virtual simulations in the initial test"
photoAlt: "gree fur"
---

Google DeepMind announced CellGemma on December 1, a model that predicts how human cells will respond to drugs and interventions such as gene editing. The aim is to reduce the number of trial-and-error experiments researchers have to run.

The model is built on Google's lightweight Gemma 4 E4B architecture. According to SiliconANGLE, it can run on a standard workstation with a single graphics processor, allowing labs to avoid cloud costs and keep sensitive data in-house. CellGemma is roughly one-sixth the size of Cell2Sentence-Scale, a 27-billion-parameter model DeepMind developed with Yale researchers a year earlier.

Training drew on more than 564 million cell states covering small-molecule drugs, cytokines, CRISPR gene interventions and real patient tumor datasets. DeepMind says the model captures roughly 50% more real biological signal than a standard statistical benchmark based on population averages. CellGemma is described as the only model to beat that benchmark across all 32 benchmark evaluations.

In the initial test, researchers ran more than 1 million virtual simulations covering 20,000 genes and 15,000 small-molecule drugs. The goal was to raise levels of the GPNMB surface protein on tumor cells so that CAR T cells could target them. Several candidate drugs increased GPNMB levels in drug-resistant thyroid cancer cell lines, and CAR T cells destroyed tumor cells that had resisted immunotherapy.

The model weights can be downloaded under the Apache 2.0 license from Hugging Face and Google AI Studio.

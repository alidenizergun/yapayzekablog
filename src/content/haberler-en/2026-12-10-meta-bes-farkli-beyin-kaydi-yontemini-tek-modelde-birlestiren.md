---
ref: "2026-12-10-meta-bes-farkli-beyin-kaydi-yontemini-tek-modelde-birlestiren"
slug: "meta-unveils-universal-brain-model-that-combines-five"
title: "Meta unveils Universal Brain Model that combines five brain recording methods in one model"
spot: "Meta's AI research unit FAIR has developed a single foundation model that learns EEG, MEG, iEEG, fMRI and fNIRS recordings together. The model ranked first in every recording method against 60 rival models."
whyItMatters: "Brain recordings have been studied separately by device. A single model leading across all of them suggests a shared foundation could be built for the field. Still, the authors say plainly that it is not ready for clinical diagnosis."
keyPoints:
  - "Meta FAIR has developed a single brain model that combines five recording methods."
  - "The model ranked first in every recording method among 60 rival models."
  - "The code is open source; only small versions of the weights were shared."
byNumbers:
  - value: "113,100 hours"
    label: "Brain recording data used in training"
  - value: "308 million"
    label: "Parameters in the largest version"
  - value: "71%"
    label: "Character accuracy in decoding sentences from MEG"
  - value: "75%"
    label: "Share of seizures caught in seizure detection"
photoAlt: "mri, magnetic resonance imaging, diagnostics, hospital, test"
---

Meta's AI research unit FAIR has unveiled the Universal Brain Model, which brings together five separate recording methods used in brain research under one roof. The model applies the foundation model approach behind large language models to brain data. The work was carried out by Meta Brain & AI, led by Jean-Rémi King, with international partners.

The model learns from EEG, MEG, iEEG, fMRI and fNIRS recordings together. Training used 113,100 hours of publicly available brain recordings from 38,100 participants across 526 studies. The signal from each method is first converted into a common format and placed in a shared anatomical reference space using 3D coordinates. During training, 75% of the data is randomly masked, and the model learns to predict the missing portion from the remaining 25%.

The largest version has 308 million parameters and was trained in about three days on eight H100 GPUs, roughly 590 GPU hours. Results were measured on NeuralBench, which was expanded to cover all five methods: 74 tasks and 99 open datasets. The model ranked first in every recording method among 60 rival models. In decoding sentences typed with MEG, it reached 71% character accuracy; the first version of Brain2Qwerty scored 63%. At a rate of one false alarm per hour, it caught 75% of seizures per patient in clinical EEG recordings, while SeizureTransformer, winner of the 2025 Seizure Detection Challenge, stuck at 60%.

## Limits and access

The model failed at predicting personality traits and at detecting ADHD, autism or dementia from fMRI. The authors state that the model is not suitable for diagnosis. The code and NeuralBench are open source under the MIT license. The weights, however, were released on Hugging Face only for four small versions with 1.6 million to 85 million parameters, under a non-commercial license. The 308-million-parameter model has not been shared yet.

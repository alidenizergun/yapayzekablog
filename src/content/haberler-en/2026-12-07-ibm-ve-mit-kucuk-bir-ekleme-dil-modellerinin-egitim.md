---
ref: "2026-12-07-ibm-ve-mit-kucuk-bir-ekleme-dil-modellerinin-egitim"
slug: "ibm-and-mit-a-small-addition-could-cut"
title: "IBM and MIT: A small addition could cut language model training compute by up to 37%"
spot: "MIT and MIT-IBM Watson AI Lab researchers claim that a \"dynamic short convolution\" layer added to transformer models requires 25% to 37% less training compute to reach the same quality."
whyItMatters: "The results rest on small models, and it is not yet known whether they will hold at larger scale."
keyPoints:
  - "The dynamic short convolution requires about 25% less training compute in the main setup."
  - "In the heavier setup, savings rise to 37%, but training slows by 22% to 25%."
  - "Experiments used models with 150 million to 2 billion parameters; the code is open source."
byNumbers:
  - value: "25% to 37%"
    label: "Less training compute"
  - value: "About 3%"
    label: "Increase in model size"
  - value: "150 million to 2 billion"
    label: "Model parameter range tested"
---

MIT and MIT-IBM Watson AI Lab researchers reported that a small layer called "dynamic short convolution," added to the transformer architecture on which most language models are built, reduces the training compute needed to reach the same quality. IBM Research announced the work on Monday, ahead of NeurIPS.

Standard models combine a word with the few words around it in the same way everywhere. In the new method, each word determines this mixture itself. In IBM's example, in the phrases "the old can opener" and "the old can swim," the first three words are grouped differently depending on the final word.

In the main setup, the method adds about 3% to model size and requires about 25% less training compute to reach the same quality. In the heavier setup, that figure rises to 37%. The cost is training speed: training slows by about 8% in the main setup and by 22% to 25% in the heavier one.

The experiments were run on models with between 150 million and 2 billion parameters, and the savings are based on projections drawn from these trials. The models are far smaller than today's leading systems, and the authors note that their tests do not show the savings would persist at that scale. The code has been shared as open source.

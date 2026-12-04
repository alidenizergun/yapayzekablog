---
ref: "2026-12-04-ibm-parametre-sayisini-yuzde-30-50-azaltan-cofrnets-katmanlarini"
slug: "ibm-open-sources-cofrnets-layers-that-cut-parameter-counts"
title: "IBM open-sources CoFrNets layers that cut parameter counts by 30-50%"
spot: "IBM Research has open-sourced a PyTorch implementation of CoFrNets, neural network layers inspired by continued fractions. The company says that in language model experiments, the layers delivered competitive or better results with 30% to 50% fewer parameters."
whyItMatters: "Achieving similar results with fewer parameters is notable because it could let models run smaller and cheaper. The findings are based on IBM's own experiments."
keyPoints:
  - "IBM has open-sourced the CoFrNets layers."
  - "Language model experiments reported 30-50% fewer parameters."
  - "Most of the code is licensed under Apache 2.0."
whatsNext: "The related NeurIPS 2026 paper will be presented in a poster session on December 8, 2026."
byNumbers:
  - value: "30% to 50%"
    label: "Fewer parameters"
  - value: "124 million"
    label: "GPT-2 parameter count in the largest example"
---

IBM Research announced on December 4, 2026 that it had open-sourced CoFrNets. CoFrNets is a PyTorch implementation of neural network layers inspired by continued fractions. The layers can replace the feed-forward or attention layers in a language model, either in all of them or in selected ones, to build hybrid models.

According to Unite.AI, IBM's latest language model experiments achieved competitive or better performance with 30% to 50% fewer parameters than standard models. The earlier CoFrGeNet work tested GPT-2 XL (1.5 billion parameters) and Llama 3 (3.2 billion parameters). Spec-CoFrGeNet reportedly delivered similar performance to a feed-forward model on a Diffusion Transformer with about 30% fewer parameters.

The code is available in a public repository. Most of it is licensed under Apache 2.0, while the adapted nanoGPT example is licensed under MIT. Setup requires Python 3.10 and PyTorch 2.0 or later. The `CoFrNet` module in the `cofrnet` package can replace the feed-forward layer. The largest example, a 124 million-parameter GPT-2 experiment on OpenWebText, requires a GPU. Some gradient tests are skipped.

The related NeurIPS 2026 paper will be presented in a poster session on December 8, 2026.

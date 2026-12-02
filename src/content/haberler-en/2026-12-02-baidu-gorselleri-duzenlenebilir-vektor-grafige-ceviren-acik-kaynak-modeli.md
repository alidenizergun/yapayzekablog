---
ref: "2026-12-02-baidu-gorselleri-duzenlenebilir-vektor-grafige-ceviren-acik-kaynak-modeli"
slug: "baidu-releases-open-source-model-that-turns-images-into"
title: "Baidu releases open-source model that turns images into editable vector graphics"
spot: "Baidu has released Unlimited-SVG as open source, built on DeepSeek-OCR. The model converts photos, screenshots and drawings into SVG code."
whyItMatters: "An openly licensed model that converts images directly into editable vectors could reduce the need to redraw graphics by hand in design and technical drawing workflows."
keyPoints:
  - "Unlimited-SVG converts images into editable SVG code."
  - "The model is built on DeepSeek-OCR and released under the MIT license."
  - "It has approximately 3 billion parameters, with approximately 500 million active per token."
byNumbers:
  - value: "approximately 3 billion"
    label: "Total parameters"
  - value: "approximately 500 million"
    label: "Active parameters per token"
  - value: "1,024"
    label: "Visual tokens generated from a 2,048 × 2,048 input"
photoAlt: "black iPad"
---

Baidu has released Unlimited-SVG, an open-source model that converts images into editable vector graphics. The model was built on DeepSeek-OCR. TechNode reported the news on December 2.

The model's targets include photographs, screenshots, floor plans, mechanical drawings and diagrams in articles. Unlike a conventional image generator, its output is SVG code, so graphics can be resized without quality loss, and text, lines and shapes can be edited separately.

The model uses a mixture-of-experts architecture. It has approximately 3 billion parameters, and approximately 500 million are activated for each token. The visual encoder compresses a 2,048 × 2,048-pixel input into 1,024 visual tokens. Baidu says the model is designed to preserve small text and fine geometric details when generating long SVG sequences.

The model was released under the MIT license and can be run locally via Transformers and vLLM.

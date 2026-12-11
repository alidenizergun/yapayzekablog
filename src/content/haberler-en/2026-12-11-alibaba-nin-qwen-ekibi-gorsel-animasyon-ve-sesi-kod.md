---
ref: "2026-12-11-alibaba-nin-qwen-ekibi-gorsel-animasyon-ve-sesi-kod"
slug: "alibaba-s-qwen-team-unveils-qwen-svg-which-generates-images"
title: "Alibaba's Qwen team unveils Qwen-SVG, which generates images, animation and sound as code"
spot: "Alibaba's Qwen team has announced Qwen-SVG, a model that produces cartoon scenes entirely as code, including images, animation, text and sound. The model weights have not been released yet."
whyItMatters: "Because the output is editable code rather than pixels, the generated visuals and sound can be changed by hand afterward. The model's real performance, benchmark results and weights remain unclear until they are shared."
keyPoints:
  - "Qwen-SVG generates images, animation, text and sound as code."
  - "Audio is written in the CodeAudio format as a sum of cosine waves."
  - "No benchmark results or model weights have been released."
---

Alibaba's Qwen team has introduced Qwen-SVG, an AI model that generates images, animation, text and sound directly as code. The model was announced through the team's blog post and an arXiv paper; The Decoder's report is dated December 11, 2026.

It draws images with paths, basic shapes and color gradients that describe how light, shadow and material behave. The parts of an object are kept in named groups, and the model can also convert photographs into vector graphics. Animations are defined with SVG animations or CSS keyframes: the code specifies motion at only a few points in time, and the browser calculates the frames in between.

Text is produced with standard typesetting using editable text elements, while handwriting is generated as outline paths, with the pen order also described. For sound, the CodeAudio format developed for this purpose splits speech, sound effects or music into short, overlapping windows. Each window is written as a sum of cosine waves, and a JavaScript program in the browser reconstructs the sound. In the team's example, a speech recording of just over 73,000 samples is described in 107 lines of code.

The report covers nine tasks, including generating calligraphy, images, animation and sound from text, converting photos and videos into animated vector graphics, and combining animation and sound in a single scene. The team has not published benchmark or performance results against other models. The model weights have not been released, and it is unclear whether an open-weight version is planned. The base model, training data and model size are also not described in the report.

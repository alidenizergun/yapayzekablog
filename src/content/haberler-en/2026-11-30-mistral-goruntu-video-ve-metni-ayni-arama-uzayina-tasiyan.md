---
ref: "2026-11-30-mistral-goruntu-video-ve-metni-ayni-arama-uzayina-tasiyan"
slug: "mistral-releases-open-weight-model-that-brings-images-video"
title: "Mistral releases open-weight model that brings images, video and text into one search space"
spot: "Mistral AI announced Mistral Multimodal Embed, an open-weight model with 1.24 billion parameters licensed under Apache 2.0. The model combines images, video and multilingual text in a single embedding space."
whyItMatters: "For companies that want to search their visual archives on their own servers, a new open option has emerged that permits commercial use and runs on a single GPU."
keyPoints:
  - "Mistral Multimodal Embed combines images, video and text in a single embedding space."
  - "The 1.24-billion-parameter model was released on Hugging Face under an Apache 2.0 license."
  - "It can run on a single H100 or H200 GPU."
---

Mistral AI announced the Mistral Multimodal Embed model, also known as Clipstral, on November 30. The model moves images, video clips and text into a shared embedding space, making it possible to search with text for visuals or video.

The model has 1.24 billion parameters in total. Of these, 409 million belong to the image encoder, 50 million to the spatiotemporal video encoder and 783 million to the text encoder. The model processes images at their native resolution and aspect ratio and was evaluated on a multilingual benchmark covering 36 languages.

According to results shared by Mistral, the model delivers the strongest image and video search performance among open-weight multimodal models with up to 4 billion parameters. For image classification, PE-Core-G is reported to rank ahead of the model. The comparisons were made among models with up to 4 billion parameters.

The model weights and inference code were published on Hugging Face under an Apache 2.0 license. Mistral says the model offers fast inference and flexible deployment. Suggested use cases include text-to-image and video search, zero-shot classification and dataset cleaning.

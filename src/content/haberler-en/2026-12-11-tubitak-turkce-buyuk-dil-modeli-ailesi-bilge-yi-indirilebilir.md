---
ref: "2026-12-11-tubitak-turkce-buyuk-dil-modeli-ailesi-bilge-yi-indirilebilir"
slug: "tubitak-releases-bilge-a-turkish-large-language-model"
title: "TÜBİTAK releases BİLGE, a Turkish large language model family, as downloadable models"
spot: "TÜBİTAK's BİLGEM has made BİLGE, its Turkish large language model family, available. The models are not distributed as a chat application but as open-weight files that institutions can run on their own computers and servers."
whyItMatters: "Institutions that do not want to send their data abroad will be able to run models prepared for Turkish on their own infrastructure. For now, the product is aimed at developers and institutions."
turkeyAngle: "Initially, three models can be downloaded from bilge.gov.tr. The goal is for Turkish institutions and startups to build their own products on them."
keyPoints:
  - "BİLGE consists of five models; initially, three can be downloaded from bilge.gov.tr."
  - "Training used 250 billion tokens selected from a pool of roughly 1 trillion words."
  - "Because the models run locally, prompts do not go to TÜBİTAK servers."
whatsNext: "The Bilge-1B-base and Bilge-gemma3-27B-it models are expected to be released later."
byNumbers:
  - value: "250 billion"
    label: "Tokens used in training"
  - value: "24 GB"
    label: "Minimum GPU memory for Bilge-9B-base"
  - value: "80 GB"
    label: "Minimum GPU memory for the translation model"
---

The Informatics and Information Security Advanced Technologies Research Center (BİLGEM) of The Scientific and Technological Research Council of Turkey (TÜBİTAK) released BİLGE, its Turkish large language model family, on December 11. Unlike a chat interface such as ChatGPT or Claude, BİLGE is initially available as three models that users can download from bilge.gov.tr and run on their own computers or servers.

The family consists of five models, three of which are now available for download. Bilge-9B-base, a 9-billion-parameter model trained from scratch, is intended for institutions' own AI applications. Bilge-gemma3-27B-translate, a 27-billion-parameter model created by further training Google's Gemma 3 model on Turkish data, performs two-way Turkish-English translation. Bilge-embedding-1B, a 1-billion-parameter model, is designed for semantic search, classification and retrieval-augmented generation (RAG). The 1-billion-parameter Bilge-1B-base and the 27-billion-parameter general-purpose Bilge-gemma3-27B-it will be released later.

For training, a raw pool of roughly 1 trillion Turkish words was assembled from internet content, books, newspapers, official documents and domain datasets. After filtering, 250 billion tokens were used in training. According to TÜBİTAK, in a test focused on cultural context and proper noun translation, the translation model outperformed Gemma 3, TranslateGemma and Qwen3.5-27B-it.

Hardware requirements were also disclosed: running Bilge-9B-base in BF16 format requires at least 24 GB of GPU memory, while the 27-billion-parameter translation model requires at least 80 GB. Because the models run locally, users' documents and prompts do not go to TÜBİTAK servers. The feature is said to target sectors such as finance, banking, health, defense and public services.

TÜBİTAK aims not to develop a consumer-facing AI application directly, but to have domestic startups and institutions build their own products on top of BİLGE.

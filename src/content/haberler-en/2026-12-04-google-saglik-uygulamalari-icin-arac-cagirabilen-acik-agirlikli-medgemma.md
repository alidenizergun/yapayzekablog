---
ref: "2026-12-04-google-saglik-uygulamalari-icin-arac-cagirabilen-acik-agirlikli-medgemma"
slug: "google-releases-medgemma-2-an-open-weight-health-model"
title: "Google releases MedGemma 2, an open-weight health model that can call tools"
spot: "Google has released MedGemma 2, built on Gemma 4. The model can query patient records, perform clinical calculations and ground its answers in provided sources."
whyItMatters: "An open-weight model that can use tools and run on a developer's own infrastructure, without sending patient data out, gives health software developers an alternative to closed APIs."
keyPoints:
  - "MedGemma 2 is based on the Gemma 4 family and adds tool calling."
  - "A 26-billion-parameter MoE model is offered alongside two separate E4B versions."
  - "The model can be used through Hugging Face, Ollama and llama.cpp, among other platforms."
byNumbers:
  - value: "26 billion"
    label: "Parameter count of the largest MoE version"
  - value: "4 billion"
    label: "Active parameters per token in the MoE version"
  - value: "4-5 GB"
    label: "Memory required by the mixed-precision E4B"
  - value: "More than 10 million"
    label: "Downloads of earlier MedGemma models"
photoAlt: "a doctor showing a patient something on the tablet"
---

Google has released the second version of MedGemma, its open-weight model for healthcare. MedGemma 2, built on the Gemma 4 family, adds native tool calling and source grounding. The first MedGemma, introduced in 2025, was limited to question answering.

The model comes in three versions: a 26-billion-parameter mixture-of-experts (MoE) model with 4 billion active parameters per token; a 4-billion-parameter E4B model for mobile and edge devices; and a mixed-precision E4B that runs on phones and desktops using Google's LiteRT-LM framework. The 26B model requires about 58 GB of inference memory and at least one 80 GB GPU. E4B uses about 18 GB at 16-bit precision, while the mixed-precision version uses 4-5 GB of memory.

The model can produce structured function calls and recognize when it needs additional information. It can generate SQL and FHIR queries to pull data from electronic health records, and write Python code that runs in a sandboxed environment for clinical scores and formulas. It grounds its answers in provided sources such as institutional guidelines or biomedical literature, pointing to the relevant sections.

MedGemma 2 can be accessed through Hugging Face Transformers, vLLM, Ollama, Unsloth, llama.cpp and MLX. Google Cloud Model Garden offers the model for evaluation and fine-tuning within a customer's own virtual private cloud. It can run on hospital servers, private clouds, mobile devices and offline workstations. According to the report, earlier MedGemma models have had more than 60,000 unique users and over 10 million downloads. For applications built with the model, clinical and regulatory responsibility remains with the developers.

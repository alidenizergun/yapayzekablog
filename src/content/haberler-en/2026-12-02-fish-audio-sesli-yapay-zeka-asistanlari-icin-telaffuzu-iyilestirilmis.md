---
ref: "2026-12-02-fish-audio-sesli-yapay-zeka-asistanlari-icin-telaffuzu-iyilestirilmis"
slug: "fish-audio-releases-s3-pro-text-to-speech-model-with"
title: "Fish Audio releases S3 Pro text-to-speech model with improved pronunciation for voice AI assistants"
spot: "Fish Audio's new text-to-speech model S3 Pro raises pronunciation accuracy on difficult text from 88.1% to 95.8%, according to the company's measurements, and its API pricing stays the same."
whyItMatters: "Fish Audio is positioning the model for automated calls involving unpredictable text such as order numbers, addresses, prices and email addresses. The pronunciation gains matter for live AI agents."
keyPoints:
  - "S3 Pro raised correct pronunciation on difficult text to 95.8%."
  - "API pricing stayed at $15 per million UTF-8 bytes."
  - "The model lists 68 languages and is available only through the API."
byNumbers:
  - value: "95.8%"
    label: "Correct pronunciation on difficult text"
  - value: "$15"
    label: "API price per million UTF-8 bytes"
  - value: "68"
    label: "Languages listed"
  - value: "About 40 milliseconds"
    label: "Time to first audio at low latency"
photoAlt: "Vintage microphone in a recording studio"
---

Fish Audio unveiled S3 Pro on December 2, a text-to-speech (TTS) model it built for live voice assistants. The model is available through a web tool, an app and an API. API pricing is unchanged from the previous version, S2.1 Pro, at $15 per million UTF-8 bytes.

According to the company's measurements, which used Artificial Analysis' pronunciation robustness test and human evaluators, the rate of correct pronunciation on difficult text passages rose from 88.1% to 95.8%. For complete strings such as code, file paths and emails, the rate rose from 79.4% to 91.1%, and for context-dependent words it rose from 86.1% to 97.1%. These figures measure pronunciation only.

Context-aware text normalization is on by default. Applications can send numbers, symbols, abbreviations and emails in their raw form; the model reads an abbreviation such as "Dr." according to context. Normalization works in 11 languages, including English, Japanese, Hindi and Mandarin. The model lists 68 languages in total, but its capabilities are not the same in every language.

Server-side time to first audio is about 40 milliseconds at the low-latency setting and about 60 milliseconds at the default setting. S3 Pro is not open-weight and is available only through the API.

---
ref: "2026-12-10-google-yapay-zeka-yapimi-icerik-denetleyicisine-kaynak-bilgisi-kontrolunu"
slug: "google-adds-source-credential-checks-to-its-ai-content-detector"
title: "Google adds source-credential checks to its AI-content detector"
spot: "Google has started checking C2PA Content Credentials records as well in images, videos and audio files uploaded to SynthID Detector. Google Cloud's Verify AI API is now generally available for images."
whyItMatters: "A single watermark is not enough to tell whether content was created with AI. Google is aiming to give users a more complete picture by combining two different verification methods."
keyPoints:
  - "SynthID Detector now also checks C2PA Content Credentials records."
  - "The check covers images, videos and audio files."
  - "The Verify AI API is now generally available for images."
photoAlt: "A black magnifying glass resting on an open book with printed text"
---

Google updated the SynthID Detector tool on December 10, 2026. The tool now searches uploaded images, videos and audio files for both the invisible SynthID watermark and C2PA Content Credentials, which are signed records showing a piece of content's origin and editing history. Google says offering the two checks in one place gives users more context.

SynthID watermarks are used by OpenAI, Nvidia, Kakao and Apple in addition to Google. HeyGen has just joined those partners.

Google Cloud also made the Verify AI API generally available for images the same day. The API combines C2PA checking with broader AI image detection in a single call. The source says general availability for the Verify AI API was announced for images; it provides no information about video and audio support.

---
ref: "2026-12-02-lizbonlu-opami-yapay-zeka-okumadan-once-kisisel-verileri-gizleyen"
slug: "lisbon-s-opami-releases-model-that-masks-personal-data"
title: "Lisbon's Opami releases model that masks personal data before AI reads it"
spot: "Opami Protect replaces personal information in text with placeholders before AI reads it. The company says its own testing shows it missed 8.3% of information, while Google Cloud DLP missed 59.5%."
whyItMatters: "Stripping personal data before it reaches AI is a real need for organizations, but the success rates cited come from the company's own measurements."
keyPoints:
  - "Opami Protect hides personal information before AI reads it."
  - "In the company's own test, it missed 8.3% of information; the rate for Google Cloud DLP was 59.5%."
  - "Pricing starts at 2 euros per million characters per month, and on-premises deployment is also available."
byNumbers:
  - value: "8.3%"
    label: "Share of information missed by Opami Protect"
  - value: "59.5%"
    label: "Share of information missed by Google Cloud DLP"
  - value: "52"
    label: "Supported languages"
  - value: "159"
    label: "Covered personal data types"
photoAlt: "a golden padlock sitting on top of a keyboard"
---

Lisbon-based startup Opami launched Opami Protect on Wednesday, December 2. The model hides personal information in a text before AI reads it. The AI works with placeholders such as PERSON_1, and the application puts the real information back into the response. The founder is Greg Stoos.

The company's own test, OpamiBench Multi, consists of 1,558 documents in 39 languages and 36,595 labeled pieces of personal information. In this test, Opami Protect missed 8.3% of the information. Google Cloud DLP's rate was 59.5%, OpenAI Privacy Filter's was 63.9%, and Microsoft Presidio's was 68.6%. Opami says these figures come from its own work; the test data, scoring tool and raw outputs are public after the launch, but there is no independent result yet.

According to Stoos, most misses occur in long English legal texts. The model achieved 96.3% on non-English documents, 78.6% on English documents, and 78.3% on court rulings. Japanese and Hebrew are the lowest-scoring languages.

The product covers 159 types of personal data in 52 languages. Cloud processing takes place in the EU, on servers in Sweden; the company says it does not store the text or detections in the cloud. Users can also run it on their own servers. There are open-source SDKs for Python and JavaScript, and an MCP server for tools such as Claude Code, Cursor and Codex. Pricing starts at 2 euros per million characters per month and drops to 0.20 euros above one trillion characters. Opami has not yet closed a funding round.

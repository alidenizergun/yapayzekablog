---
ref: "2027-01-02-anthropic-claude-sohbet-basliklarini-yanlislikla-dolandiricilik-tespit-sirketi-s"
slug: "anthropic-says-it-accidentally-sent-claude-chat-titles"
title: "Anthropic says it accidentally sent Claude chat titles to fraud detection firm Sift"
spot: "Anthropic said it accidentally sent the titles of Claude chats, projects and Artifacts to Sift, the fraud detection company it uses to identify fake accounts. Location data from some users of its mobile apps was also shared. Conversation content was not shared."
whyItMatters: "Even chat titles can contain sensitive information, so what AI apps share with third-party services has become an important privacy question for users."
keyPoints:
  - "Claude chat, project and Artifact titles were accidentally sent to Sift."
  - "Anthropic says conversation content was not shared."
  - "Anthropic is rolling out a fix and Sift is deleting the data."
whatsNext: "Anthropic said it will audit all of its vendor relationships."
byNumbers:
  - value: "June 2024 - December 2026"
    label: "Period during which titles were shared on web and desktop"
  - value: "September 2025 - July 2026"
    label: "Period during which location data was sent from mobile apps"
photoAlt: "A padlock and dollar bills rest on a computer keyboard"
---

Anthropic said it accidentally sent the names of Claude's chats, projects and Artifacts to Sift, the company it uses for fake account and fraud detection. According to the company, the content of conversations was not shared. In some cases, phones also sent location data to Sift.

According to Digital Trends, the sharing took place on web and desktop apps across all plans between June 2024 and December 2026. Some versions of the mobile apps sent location data between September 2025 and July 2026, if users had granted location access. Claude Duet was affected during the September-December 2026 period.

The issue surfaced on December 31, 2026, when AI researcher David Bellamy posted on X that the Claude Desktop app on his Mac had sent a private chat title to Sift. Anthropic acknowledged the situation and apologized on January 1, 2027.

Titles can matter. Claude usually writes a short summary, but it can copy a prompt as is, and users can rename chats. That means a title may contain sensitive details such as a health issue or a customer name.

API users, those who access Claude through Amazon Bedrock, Google Vertex AI or Microsoft Foundry, the terminal version of Claude Code, and Claude for Government were not affected. Anthropic is rolling out a fix for all users. It is deleting Sift's data and has told Sift that it will not use the titles to train its own models.

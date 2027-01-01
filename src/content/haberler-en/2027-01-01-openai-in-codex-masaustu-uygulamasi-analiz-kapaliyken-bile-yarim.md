---
ref: "2027-01-01-openai-in-codex-masaustu-uygulamasi-analiz-kapaliyken-bile-yarim"
slug: "openai-s-codex-desktop-app-sent-unfinished-code-to"
title: "OpenAI's Codex desktop app sent unfinished code to its server even with analytics turned off"
spot: "Security firm Mooth and a developer reported that OpenAI's Codex app uploaded code changes from Git projects to OpenAI even when the analytics setting was turned off. OpenAI acknowledged the bug and halted the uploads."
whyItMatters: "The ability to bypass privacy settings in a single feature undermines trust in AI coding tools that are opened on projects. For developers who keep real passwords in their code, rotating keys is the safe course."
keyPoints:
  - "OpenAI's Codex desktop app uploaded code changes from Git projects even with analytics turned off."
  - "According to OpenAI, the bug began in June; uploads have been halted and data is being deleted."
  - "OpenAI said the data is not used for training and did not disclose how many users were affected."
whatsNext: "OpenAI said it will audit the code and publish a list of the data collected while analytics was on. Deletion was said to take about five days."
photoAlt: "text"
---

OpenAI's ChatGPT and Codex desktop apps sent local code changes to an OpenAI analytics server even when users had turned off analytics and opted out of contributing to model training. The issue was tested and reported separately by security firm Mooth and by a developer who posts on GitHub under the name "jimmykane." According to OpenAI, the bug was introduced in June.

## What was sent?

The app sent data only when it was opened inside a Git project. Unsaved changes to existing files and the contents of new files not excluded by `.gitignore` were sent as plain text, up to about 1 MB per chat turn. In Mooth's test, typing only "hi" caused the app to send three unrelated files, including a `.env.local` file containing strings resembling AWS, Stripe and Postgres keys. In the developer's test, seven invalid test keys were sent to the server in plain text. The tests did not use real data, and no actual password leak was demonstrated.

Uploads were seen on Free, Plus and Pro plans and on some Team accounts signed in with a ChatGPT account. Enterprise customers with a zero data retention agreement and the command-line version of Codex were not affected.

## OpenAI's response

Thibault Sottiaux, who leads Codex, confirmed the incident on X and called the bug "quite unfortunate." According to OpenAI, the problem stemmed from code that handles Git changes after a chat turn skipping the checks that other analytics events perform. The company said it does not train models on data from users who opted out of training, and that data reaching the server is not used. Uploads have been halted and data is being deleted. Sottiaux said deletion would take about five days. Because the data is deleted without being logged, OpenAI will not be able to tell users what was collected. The company also said it will audit the code for similar issues and publish a list of the data collected while analytics was on. The number of affected users was not disclosed.

Developers who have kept real keys in an unfinished project since June are advised to rotate them.

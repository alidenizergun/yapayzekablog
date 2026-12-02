---
ref: "2026-12-02-hugging-face-ve-github-a-binlerce-sahte-oyun-hilesi"
slug: "thousands-of-fake-game-cheat-pages-uploaded-to"
title: "Thousands of fake game cheat pages uploaded to Hugging Face and GitHub, users steered to malware"
spot: "According to JFrog researchers, attackers opened thousands of fake pages on both platforms. The pages direct users to software that steals browser passwords and game session data."
whyItMatters: "Trusted developer platforms are being abused to host fake pages, so being hosted on a platform alone is not a security signal."
keyPoints:
  - "At least 3,501 Hugging Face Spaces link to at least 1,559 GitHub repositories."
  - "The pages direct users to information-stealing malware."
  - "Hugging Face has disabled the relevant Spaces, while GitHub says it is reviewing the matter."
byNumbers:
  - value: "3,501"
    label: "Hugging Face Spaces identified"
  - value: "1,559"
    label: "Linked GitHub repositories"
  - value: "340,000"
    label: "GitHub stars exchanged among the accounts"
photoAlt: "hacker, safety, computer, the internet, network"
---

JFrog Security Research reported that attackers have flooded Hugging Face and GitHub with fake game cheat pages. According to the research, at least 3,501 Hugging Face Spaces link to at least 1,559 GitHub repositories. In addition, at least 201 Hugging Face model repositories contain fake or empty pages. The pages are hosted in 175 Hugging Face accounts.

The campaign ran in at least three waves. Between November 29 and 30, more than 1,500 repositories were created within about 11 hours. The accounts exchanged roughly 340,000 GitHub stars among themselves. An earlier wave saw about 500 repositories removed by GitHub.

## How does the attack work?

Victims first land on a Hugging Face Space that appears to be a tool or demo, are then routed to a GitHub repository, and finally to an external site that imitates a verified software download page. The site uses the ClickFix technique: users are asked to copy a command and paste it into the Windows Run dialog. A password-protected ZIP download is also offered. In one of the examples, the lure was a Roblox cheat called Peroxide Script GUI.

The downloaded software is described as information-stealing malware; it has not been linked to a known malware family or threat group. It reportedly steals browser passwords, cookies, history and autofill data, Roblox and Steam session tokens, clipboard contents and screenshots. JFrog reported the campaign to both platforms; Hugging Face disabled the relevant Spaces, while GitHub said it is reviewing the matter.

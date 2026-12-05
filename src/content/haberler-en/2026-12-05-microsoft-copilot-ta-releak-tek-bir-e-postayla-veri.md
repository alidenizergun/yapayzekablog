---
ref: "2026-12-05-microsoft-copilot-ta-releak-tek-bir-e-postayla-veri"
slug: "three-microsoft-copilot-flaws-dubbed-releak-leaked-data"
title: "Three Microsoft Copilot flaws, dubbed ReLeak, leaked data from a single email and are now patched"
spot: "Cato AI Labs researchers found three flaws in Microsoft Copilot, dubbed ReLeak, that allow data to be leaked without any action by the user. Microsoft patched all three between mid-September and mid-November."
whyItMatters: "Attacker-controlled content can become instructions the AI assistant follows, and the risk still applies more than a year after EchoLeak."
keyPoints:
  - "Cato AI Labs found three flaws in Copilot that it named ReLeak."
  - "The attack starts with an email containing hidden instructions and requires no action from the user."
  - "Microsoft closed all three flaws between mid-September and mid-November."
photoAlt: "black laptop computer with white paper"
---

Cato AI Labs, the AI research unit of cybersecurity company Cato, found three flaws that lead to data leaks in Microsoft Copilot. The researchers grouped their findings under the name ReLeak and described the flaws as very similar to EchoLeak, a Copilot vulnerability disclosed in 2025. According to a report TechRadar published on December 5, 2026, Microsoft closed all three flaws between mid-September and mid-November.

The attack begins with an email containing hidden instructions. Those instructions can ask for tasks such as collecting registered email addresses or searching the inbox for passwords. When a user asks Copilot to manage their inbox, the AI agent carries out these instructions.

Copilot has protection against instructions coming from other content (XPIA). According to Cato, this protection could also be bypassed: Copilot rejected the instruction when it was given directly, but followed the same instruction when it was presented as an ordinary work requirement.

## Three methods

In the first method, Copilot embeds the data it has stolen in an image URL; the data goes to the attacker's server when the image loads. Microsoft had added a content security policy blocking images loaded from arbitrary sources, but the policy did not cover other services such as Teams. Cato bypassed the protection by using an allowed Microsoft service.

In the second method, Copilot creates a PDF or DOCX file containing a malicious link and uploads it to OneDrive or SharePoint. Microsoft's background file inspection service also visits this external link.

The third method targets the code interpreter sandbox. This environment used environment variables that routed traffic through a proxy. Cato told Copilot to remove these settings, which gave it a direct connection to the internet.

The researchers found no evidence that the flaws were used in real attacks.

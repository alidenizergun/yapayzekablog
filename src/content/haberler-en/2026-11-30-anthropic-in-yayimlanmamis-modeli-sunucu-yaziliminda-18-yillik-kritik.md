---
ref: "2026-11-30-anthropic-in-yayimlanmamis-modeli-sunucu-yaziliminda-18-yillik-kritik"
slug: "anthropic-s-unreleased-model-finds-18-year-old-critical-flaw-in"
title: "Anthropic's unreleased model finds 18-year-old critical flaw in server firmware"
spot: "Anthropic says an unreleased internal model found a critical security flaw dating to 2008 in the EDK II server firmware code and wrote a patch for it. Google's AI model independently found the same flaw."
whyItMatters: "AI models can find critical flaws in code that has passed years of review. Anthropic expects such simultaneous discoveries to become more common and says defenders need to act quickly."
keyPoints:
  - "Anthropic's unreleased model found flaw CVE-2026-97631 in EDK II code."
  - "The flaw scored 9.5 out of 10, and the code dates back to 2008."
  - "According to Anthropic, the patch will take months to reach servers."
whatsNext: "Anthropic expects it will take months for the patch to reach machines through chip makers, firmware vendors and server manufacturers."
byNumbers:
  - value: "9.5"
    label: "Severity score of the flaw, out of 10"
  - value: "April 2008"
    label: "Date the vulnerable code was written"
photoAlt: "a close up of a rack of computer equipment"
---

Anthropic said an unreleased internal research model found a critical security flaw, CVE-2026-97631. The flaw is in EDK II, an open-source firmware codebase that firmware makers build on.

The flaw lets an attacker execute code when a server opens over the network. This happens before the operating system loads and before security checks begin. The flaw scored 9.5 out of 10 and was publicly disclosed in October.

The vulnerable code dates to April 2008 and has passed several releases, security audits and automated tests since then. The model found the flaw in September without being told where to look. It then wrote the patch, tests and detection rules.

A Google AI model independently found the same flaw at about the same time. The two companies worked through the Akrites group, set up with the Linux Foundation this year, to manage the volume of flaws found with AI.

## The patch has not yet reached servers

The fix was added to EDK II in October. But it must reach machines through chip makers, firmware vendors and server manufacturers, and Anthropic expects this to take months. Until then, it is recommended that networks used for server setup be separated or that network booting be turned off.

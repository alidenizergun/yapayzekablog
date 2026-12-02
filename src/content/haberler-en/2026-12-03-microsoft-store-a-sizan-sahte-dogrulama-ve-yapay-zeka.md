---
ref: "2026-12-03-microsoft-store-a-sizan-sahte-dogrulama-ve-yapay-zeka"
slug: "fake-authenticator-and-ai-apps-on-microsoft-store"
title: "Fake authenticator and AI apps on Microsoft Store were installing malware"
spot: "Palo Alto Networks' Unit 42 team reported that three fake two-factor authentication apps and an AI image upscaling app on the Microsoft Store were malware loaders. The apps have been removed from the store."
whyItMatters: "Official app stores can also be used to distribute malware, and authentication apps are a particularly sensitive target for compromised accounts."
keyPoints:
  - "Four malicious apps have been removed from the Microsoft Store."
  - "The apps downloaded additional malware and tried to evade antivirus scans."
  - "Users who installed them are advised to change their passwords and set up two-factor authentication again."
byNumbers:
  - value: "4"
    label: "Malicious apps that infiltrated the store"
  - value: "September 2026"
    label: "Start of the campaign"
photoAlt: "a padlock on top of a laptop computer"
---

Palo Alto Networks' Unit 42 team found four malicious apps on the Microsoft Store: 2FA Code Engine, Velora Auth, Vespera Auth, and Ascalora, which was marketed as a local AI image upscaler. The first three appeared to be two-factor authentication apps. Microsoft has removed the apps from the store.

All four worked as malware loaders: they collected information about the infected computer, connected to the attackers' command-and-control servers, and downloaded additional software. Apart from 2FA Code Engine, the apps worked as advertised, which made them harder to detect. The downloaded software included trojanized versions of Boost Note and GitHub Desktop.

On computers with third-party antivirus software, the apps stayed silent. On computers running Microsoft Defender, they requested administrator privileges and tried to exclude the C: drive from scans. The campaign began in September 2026. According to TechRadar, BleepingComputer reported that the apps were downloaded hundreds of times before they were removed. The attackers may also have used Google and Meta ads and search engine poisoning.

Researchers have not explained how the apps got into the store and have not tied the campaign to a specific threat group. Users who installed the apps are advised to uninstall them, run a deep antivirus scan, change all passwords, and set up multi-factor authentication again using a trusted app.

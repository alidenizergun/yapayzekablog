---
ref: "2026-12-15-microsoft-yapay-zeka-destekli-saldirgan-deutz-un-guncelleme-sistemi"
slug: "microsoft-ai-assisted-attacker-reached-hundreds-of-organizations-throu"
title: "Microsoft: AI-assisted attacker reached hundreds of organizations through DEUTZ's update system"
spot: "According to Microsoft, attackers hijacked the update channel of SerDia software from German engine maker DEUTZ. More than 1,000 devices were affected, and the attack is believed to have used an agent-based attack framework."
whyItMatters: "The attack shows that AI agents can automate the attack process. Because scripts can be modified within minutes, defenders' response time is shortened."
keyPoints:
  - "Attackers hijacked the update channel for DEUTZ's SerDia software."
  - "According to Microsoft, more than 1,000 devices were affected."
  - "Scripts were modified seven times in less than two hours."
photoAlt: "Combination lock on credit cards and keyboard"
---

According to Microsoft, attackers hijacked the update system for SerDia, a motor fault detection and diagnostic software made by German engine maker DEUTZ. By controlling the server from which updates were downloaded, the attackers distributed malicious files through the official update channel. Microsoft reported that more than 1,000 devices and hundreds of organizations were affected.

The first signs appeared on December 2, 2026, and widespread distribution began on December 3. No sign of a breach was found on DEUTZ's main website; the attackers are believed to have used a server on a different domain for updates.

## AI fingerprints

Data-collecting scripts were modified seven times in less than two hours and re-sent to infected machines. The last three versions were deployed within approximately nine minutes. Microsoft assesses that the attack used an agentic attack framework. It says the framework may have been derived from a modified version of the open-source ARTEX, but does not state this definitively. As evidence, Microsoft points to the number "9911," which resembles agent IDs, and file names such as "probe" and "beacon."

The malware can collect passwords saved in browsers, session cookies, encryption keys, SSH private keys, AWS and Git credentials, Kubernetes and Docker configurations, and VPN settings. Microsoft has not been able to verify which data was actually stolen.

## What should be done?

Microsoft says reinstalling SerDia is not enough, because the malicious files have been placed in Windows startup folders and in locations tied to Group Policy. It recommends identifying affected devices, deleting the malicious files, and renewing any credentials that may have been accessed, especially administrator accounts, cloud access keys and SSH keys.

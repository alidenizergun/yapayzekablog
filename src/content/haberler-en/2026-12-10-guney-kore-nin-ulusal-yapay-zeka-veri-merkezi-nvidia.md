---
ref: "2026-12-10-guney-kore-nin-ulusal-yapay-zeka-veri-merkezi-nvidia"
slug: "south-korea-s-national-ai-data-center-hacked-via"
title: "South Korea's national AI data center hacked via Nvidia driver flaw"
spot: "NHN Cloud, which operates South Korea's national AI data center, said attackers gained entry through a flaw in an Nvidia GPU driver. The breach reached hypervisors that run customers' virtual servers."
whyItMatters: "GPU drivers in AI infrastructure are also part of the attack surface. In shared GPU services, a driver flaw can reach customers' virtual servers."
keyPoints:
  - "Attackers entered NHN Cloud's Gwangju facility through an Nvidia GPU driver flaw."
  - "Unauthorized access took place between November 29 and December 5."
  - "No personal data leaks have been found so far, and the number of affected customers has not been disclosed."
byNumbers:
  - value: "November 29 - December 5"
    label: "Unauthorized access period"
  - value: "21.3 trillion won"
    label: "Planned AI spending"
photoAlt: "computers, information technology, cyber security, black computer, black technology"
---

NHN Cloud, which operates South Korea's national AI data center, said attackers gained access to its system by exploiting a flaw in an Nvidia GPU driver. The breach reached some hypervisors running customers' virtual servers at the company's facility in Gwangju. NHN Cloud is still working to determine the scope of the attack.

NHN Cloud first detected an initial intrusion attempt on November 29 at around 5:25 a.m. local time, though the exact timing is still under review. Unauthorized access and malware installation took place between November 29 and December 5. The breach was confirmed on December 5, and NHN Cloud published its statement on December 6. The attacker entered a container in the Gwangju region through a flaw in some GPU drivers and then loaded malware. Some customer servers on the same hypervisor were observed communicating with external systems.

The company blocked external servers used in the attack, shut down the API of a management tool the attacker had accessed, isolated and shut down relay nodes, and deleted access credentials believed to have been exposed. Customers were asked to check their logs for traffic to 84.32.70.155 and 66.165.226.43. The incident was reported to the Korea Internet & Security Agency (KISA).

No personal data leaks have been found so far. The number of affected customers and the Nvidia flaw that was exploited have not been disclosed. Digital Daily pointed to CVE-2026-47501, which Nvidia patched at the end of September, but did not say it was the flaw used. Naver Cloud said it had closed the relevant flaw and had not seen a similar attempt, while KT Cloud said it had found nothing in its internal checks.

The national AI data center rents GPU computing power to companies, universities, research institutions and public bodies. South Korea plans to nearly double its AI spending next year, to 21.3 trillion won.

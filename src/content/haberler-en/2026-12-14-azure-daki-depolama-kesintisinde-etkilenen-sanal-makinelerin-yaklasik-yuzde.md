---
ref: "2026-12-14-azure-daki-depolama-kesintisinde-etkilenen-sanal-makinelerin-yaklasik-yuzde"
slug: "about-80-of-virtual-machines-hit-by-azure"
title: "About 80% of virtual machines hit by Azure storage outage have recovered"
spot: "Microsoft said about 80% of the virtual machines affected by the Azure storage outage that began on December 13 were running again as of 01:31 UTC on December 14. Some storage clusters still require manual intervention."
whyItMatters: "AI and cloud services running on Azure are vulnerable to disruption, and it is unclear how long the impact will last until the root cause is identified."
keyPoints:
  - "About 80% of the affected virtual machines had recovered as of 01:31 UTC on December 14."
  - "The outage began around 17:30 UTC on December 13 and affected multiple regions."
  - "Microsoft found signs of memory corruption in the Host Agent component; the root cause has not been confirmed."
byNumbers:
  - value: "About 80%"
    label: "Share of affected virtual machines recovered"
  - value: "17:30 UTC"
    label: "Approximate start time of the outage"
---

Microsoft's storage outage on its Azure cloud service is ongoing. According to Unite.AI, Microsoft said about 80% of the virtual machines affected by the outage had recovered as of 01:31 UTC on December 14, 2026. The problem began around 17:30 UTC on December 13.

The outage affected multiple regions: the Americas, Europe, Asia Pacific, and the Middle East and Africa. Alerts were seen for services including storage accounts, virtual machines and Azure SQL Database. The North Central US and West Central US regions returned to normal for the listed services; alerts continue in many other regions.

Microsoft's priority is to safely and broadly restore the affected storage resources and to understand the underlying cause. The company said some storage clusters still need to be investigated and recovered manually. A parallel recovery process is being rolled out to more storage units, and the health of recovered servers is being monitored.

The main suspicion is that the Host Agent (RDAgent) component, which manages the servers that support Azure Storage, unexpectedly shut down or failed to start. Microsoft found signs of memory corruption in this component. The timing points to a link with a recent software or configuration change, but the exact cause has not been confirmed. The initial analysis found no evidence of a cybersecurity incident.

---
ref: "2026-12-09-dragos-abd-su-sebekelerini-vuran-turntag-zararli-yazilimini-acikladi"
slug: "dragos-discloses-turntag-malware-that-hit-us-water"
title: "Dragos discloses TURNTAG malware that hit US water networks; attacker got AI help"
spot: "Cybersecurity firm Dragos announced TURNTAG, the tenth known malware targeting industrial control systems. The STRUVITE group behind it is reportedly using large language models for reconnaissance and tool development."
whyItMatters: "According to Dragos, even a simple malware can create uncertainty by altering controller values. The physical outcome is determined by controller programming, independent safety systems and operator response."
keyPoints:
  - "Dragos describes TURNTAG as the tenth known industrial control system (ICS) malware."
  - "About 2,000 controllers and more than 100 utilities were affected in the first wave in July."
  - "STRUVITE is reportedly using large language model support for reconnaissance and tool development."
byNumbers:
  - value: "Approximately 2,000"
    label: "Controllers that lost control"
  - value: "Approximately 300"
    label: "Controllers targeted in the second wave"
  - value: "97%"
    label: "Share of targets where values were changed"
photoAlt: "a close-up of a control panel"
---

Dragos publicly disclosed the TURNTAG malware on December 9, 2026. The company describes it as the tenth known industrial control system (ICS) malware and calls the group behind the two waves of attacks in July STRUVITE. Dragos says the group used large language model support for reconnaissance and tool development. That does not mean the attack was carried out by AI on its own.

In the first wave (July 26-27), internet-exposed Rockwell Automation MicroLogix 1100 and 1400 controllers were compromised, and their passwords and IP addresses were changed. Visibility and control over about 2,000 controllers were lost across more than 100 U.S. water and wastewater utilities. Some utilities switched to manual operation, issued boil-water advisories or shut down facilities.

In the second wave (July 28-31), TURNTAG targeted about 300 CompactLogix controllers. Dragos recorded at least 21 TURNTAG operations in four days, and at least one value-altering write was observed on roughly 97% of the targeted controllers. Affected sectors include water, oil and gas, and manufacturing.

## How it works

Dragos describes the malware as “low-sophistication but fully functional.” It communicates directly with controllers, reads and writes values, can disable alarms, and does not require exploits or credentials to change values on accessible devices. Targets are selected based on location and internet exposure.

Dragos does not attribute STRUVITE to a government or organization. State and industry reports link overlapping activity to Iran-linked actors. The company recommends creating an inventory of internet-exposed controllers and comparing current values against trusted records.

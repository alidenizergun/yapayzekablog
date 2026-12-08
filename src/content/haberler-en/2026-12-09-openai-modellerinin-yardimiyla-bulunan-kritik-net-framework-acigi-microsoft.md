---
ref: "2026-12-09-openai-modellerinin-yardimiyla-bulunan-kritik-net-framework-acigi-microsoft"
slug: "critical-net-framework-flaw-found-with-help-from"
title: "Critical .NET Framework flaw found with help from OpenAI models lands in Microsoft patches"
spot: "Microsoft's December security update fixed 1,329 flaws, including a critical .NET Framework flaw rated 9.8 that Searchlight Cyber researchers found using OpenAI models."
whyItMatters: "In this research, OpenAI models helped uncover a critical .NET Framework flaw. The rapid rise in the annual number of vulnerabilities is also adding to the patching burden."
keyPoints:
  - "Microsoft fixed 1,329 flaws in its December update."
  - "The .NET Framework flaw found with help from OpenAI models was rated 9.8."
  - "There are signs that two of the flaws have been exploited."
byNumbers:
  - value: "1,329"
    label: "Flaws fixed in the December update"
  - value: "9.8"
    label: "Severity score of the .NET Framework flaw"
  - value: "6,861"
    label: "Total flaws Microsoft recorded in 2026"
photoAlt: "turned on gray laptop computer"
---

Microsoft fixed 1,329 security flaws in its products with its December 2026 Patch Tuesday update. CyberScoop reported that 811 were in Windows, 220 in Office, 104 in SQL Server and 78 in developer tools.

The most notable flaw is CVE-2026-142748, a .NET Framework remote code execution vulnerability rated 9.8. Found by Adam Kues of the Searchlight Cyber research team, the flaw allows code to be executed without authentication via a single HTTP request to IIS servers running ASP.NET Framework. According to Searchlight, the flaw stems from a logic error rather than memory corruption, and under default settings it affects versions from Windows Server 2012 through 2025.

OpenAI's models helped with the research. Searchlight and OpenAI are not yet sharing the detailed technical write-up. Mitigation recommendations were shared with Cloudflare and Akamai, and Searchlight published a video explaining the flaw.

The update includes signs that two flaws have been exploited: CVE-2026-139934 in Azure API Management and CVE-2026-145693 in Exchange Server. Microsoft has not disclosed who carried out the attacks, against whom, or how. Microsoft's total flaw count for 2026 reached 6,861, which represents an increase of more than 439% over 2025.

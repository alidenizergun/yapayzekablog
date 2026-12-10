---
ref: "2026-12-11-openai-gpt-6-2-astra-yi-kriyo-elektron-mikroskobu"
slug: "openai-tests-gpt-6-2-astra-on-100-cryo-electron-microscopy"
title: "OpenAI tests GPT-6.2 Astra on 100 cryo-electron microscopy tasks"
spot: "OpenAI has released results from CryoAnalysisBench, a test it developed with Ligo Biosciences. GPT-6.2 Astra, extracting protein structures from cryo-electron microscopy data, came within 0.1 angstroms of published structures in some cases."
whyItMatters: "The results suggest AI agents can autonomously carry out much of the workflow in experimental biology data, but success so far is limited to easier samples."
keyPoints:
  - "CryoAnalysisBench tests agents on cryo-EM data with 100 tasks."
  - "Astra came within 0.1 angstroms of published structures on three standard samples."
  - "According to OpenAI, expert-level performance was seen mainly on easier complexes."
byNumbers:
  - value: "100"
    label: "Tasks in the test"
  - value: "1.50 angstroms"
    label: "Apoferritin resolution"
  - value: "More than 80%"
    label: "Share of complexes with backbone matching a published structure"
photoAlt: "black microscope"
---

OpenAI has announced results from CryoAnalysisBench, a test it developed with Ligo Biosciences. According to Unite.AI, the test compares AI agents with structures produced by experts using experimental cryo-electron microscopy (cryo-EM) data. The test consists of 100 tasks: 50 map reconstructions, 30 model building tasks, 10 end-to-end tasks and 10 local resolution improvements. Each task runs in an isolated container with no internet access.

GPT-6.2 Astra came within 0.1 angstroms of published structures for apoferritin, beta-galactosidase and 20S proteasome samples, reaching resolutions of 1.50, 1.76 and 2.03 angstroms, respectively. On harder samples, it achieved 3.17 angstroms for the 150 kDa influenza hemagglutinin trimer and 3.09 angstroms for the 110 kDa nitrite reductase.

In model-building tasks, Astra closely matched the backbone of more than 80% of complexes to the published structure without tools such as Coot. The benchmark required a Cα lDDT score of at least 0.85. In 30 map reconstruction tasks, the model delivered results in about half the time on average without specialized tools, roughly half the time of work done with specialized tools. Without packages such as RELION, it wrote its own software for motion correction, classification and reconstruction.

OpenAI says Astra demonstrated expert-level performance mainly on easier complexes. In weaker runs, an early decision made during the process undermined the entire subsequent analysis.

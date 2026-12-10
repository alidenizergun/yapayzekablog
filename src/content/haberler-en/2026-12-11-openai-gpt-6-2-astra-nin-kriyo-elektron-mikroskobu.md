---
ref: "2026-12-11-openai-gpt-6-2-astra-nin-kriyo-elektron-mikroskobu"
slug: "openai-tests-gpt-6-2-astra-on-cryo-electron-microscopy-data"
title: "OpenAI tests GPT-6.2 Astra on cryo-electron microscopy data analysis"
spot: "OpenAI unveiled CryoAnalysisBench, a 100-task benchmark it developed with Ligo Biosciences. GPT-6.2 Astra reached resolutions close to expert results on some samples, though the company said the success was mostly seen in simpler complexes."
whyItMatters: "The results suggest AI agents can approach expert-level results in laboratory data analysis, but their success depends on how difficult the sample is and on early decisions."
keyPoints:
  - "CryoAnalysisBench is a 100-task test that measures agents' cryo-EM analysis capabilities."
  - "Astra came within 0.1 Å of expert resolution on three standard samples."
  - "OpenAI said the success was mostly seen in simpler complexes."
byNumbers:
  - value: "100"
    label: "Tasks in CryoAnalysisBench"
  - value: "More than 80%"
    label: "Share of complexes whose backbone closely matched the deposited structure"
  - value: "1.50 Å"
    label: "Resolution reached on apoferritin"
photoAlt: "A microscope being used to examine a substance"
---

OpenAI announced CryoAnalysisBench on December 10, 2026, a benchmark that measures AI agents' ability to analyze experimental cryo-electron microscopy (cryo-EM) data. Prepared with Ligo Biosciences, the test consists of 100 tasks, and agents' outputs are compared with structures produced by experts.

Of the tasks, 50 involve map reconstruction, 30 involve model building, 10 cover end-to-end analysis from raw microscope images to an atomic model, and 10 involve local resolution improvement. Each task runs autonomously with scientific tools in an isolated container without internet access. The test set covers complexes ranging from 40 kDa to 3.4 MDa, as well as a complete adenovirus particle.

According to the reported results, GPT-6.2 Astra came within 0.1 Å of the recorded expert resolution on apoferritin (1.50 Å), beta-galactosidase (1.76 Å) and the 20S proteasome (2.03 Å). On harder samples, it achieved 3.17 Å for the influenza hemagglutinin trimer and 3.09 Å for nitrite reductase. In model-building tasks, the backbone closely matched the recorded structure in more than 80% of the complexes.

When no cryo-EM software was provided, Astra wrote its own software for motion correction, classification and reconstruction. In the 30 map tasks, average time in this setting fell by roughly half compared with working with specialized tools; GPU-accelerated applications often reached expert-level resolution within a few hours.

## Limitations

OpenAI said Astra's expert-level performance was shown mainly on easier complexes. In failed attempts, an early decision undermined the rest of the analysis. Therefore, intermediate results need to be evaluated and earlier choices re-examined.

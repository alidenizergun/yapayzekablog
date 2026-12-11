---
ref: "2026-12-11-google-deepmind-elektrik-sebekesindeki-sikisikligi-milisaniyelerde-gideren-iki-m"
slug: "google-deepmind-unveils-two-models-that-ease-grid"
title: "Google DeepMind unveils two models that ease grid congestion in milliseconds"
spot: "Google DeepMind has unveiled CANOS-PST and CANOS-Switch, models that help grid operators reduce transmission line overloads within milliseconds. The models have not yet been tested on a live grid."
whyItMatters: "The results come from synthetic and competition data. Whether the method works on real grids depends on tests operators will run."
keyPoints:
  - "CANOS-PST reduced line overloading by 31% and ran far faster than a conventional optimizer."
  - "CANOS-Switch reduced overloading by 21% on a network with 15 switches."
  - "The models are not yet on live grids; offline testing comes first."
whatsNext: "DeepMind identifies coordinating both types of equipment together as the next step. Before deployment, experts must conduct rigorous offline testing."
byNumbers:
  - value: "31%"
    label: "Reduction in line overloading by CANOS-PST"
  - value: "21%"
    label: "Reduction in overloading by CANOS-Switch"
  - value: "More than $17 billion"
    label: "Cost of congestion in the US in 2025"
photoAlt: "black electric pylon under orange clouds during daytime"
---

Google DeepMind on December 11 announced two machine learning models aimed at reducing transmission congestion in electrical grids: CANOS-PST and CANOS-Switch. According to the company, congestion means there is enough power in the grid to meet demand, but not enough transmission capacity to carry that power where it is needed. DeepMind says congestion costs in the US exceeded $17 billion in 2025, and that congestion management in Europe was estimated at 8.9 billion euros in 2024.

Operators usually resolve congestion by adjusting power plant outputs. Redispatch methods avoid this cost but are often too slow to be practical. CANOS-PST manages phase-shifting transformers, while CANOS-Switch manages the switches that connect and disconnect links at substations. Both take a snapshot of the grid as input and predict physically valid settings.

Tests used synthetic datasets sampling realistic US transmission networks, as well as data from the ARPA-E Grid Optimization Competition. On a network with more than 1,000 substations and 29 phase-shifting transformers, CANOS-PST reduced total line overloading by 31%. The result was on par with a conventional optimizer but two to three orders of magnitude faster. On a 15-switch network, CANOS-Switch reduced overloading by 21%.

DeepMind says the models manage the two equipment types separately, while real control rooms coordinate multiple equipment types together. Joint coordination is the next step. Before deployment, domain experts need to evaluate the models through rigorous offline testing and comparisons with live grid operations.

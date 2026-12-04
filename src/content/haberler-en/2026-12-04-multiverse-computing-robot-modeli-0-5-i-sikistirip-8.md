---
ref: "2026-12-04-multiverse-computing-robot-modeli-0-5-i-sikistirip-8"
slug: "multiverse-computing-shrinks-robot-model-0-5-into-ash"
title: "Multiverse Computing shrinks robot model π0.5 into Ash models that run on 8 GB cards"
spot: "Multiverse Computing has released two new models that shrink Physical Intelligence's π0.5 robot model by 58%. Ash-Droid and Ash-Libero can run on an 8 GB Jetson card."
whyItMatters: "Shrinking robot models to a size that can run locally on a single developer card lowers the bar for robots that work without a cloud connection, but the results so far rest only on simulation."
keyPoints:
  - "The models run at about 230 milliseconds per decision on the 8 GB Jetson Orin Nano Super card."
  - "Success rates were measured only in simulation, in the company's own tests."
byNumbers:
  - value: "3.62 billion → 1.51 billion"
    label: "Ash-Droid parameter count"
  - value: "230 milliseconds"
    label: "Ash-Droid decision time on the Jetson Orin Nano Super"
  - value: "41.8%"
    label: "Ash-Droid's RoboLab success rate"
  - value: "$20 million"
    label: "Annual revenue threshold for commercial use"
photoAlt: "robot, arm, technology, robot arm, robotics"
---

Multiverse Computing announced two smaller models on December 4 derived from Physical Intelligence's open-source robot model π0.5: Ash-Droid and Ash-Libero. The company says it has applied its own CompactifAI compression method to a robot model for the first time. The parameter count of these models, which process vision, language and action together, fell from 3.62 billion to 1.51 billion (Ash-Droid) and 1.46 billion (Ash-Libero). Weight files also dropped from 7.47 GB to about 3 GB.

Compression was done in four steps: tensor network analysis, component-wise compression, retraining in which the full-size model served as a teacher, and fine-tuning targeting points where the original was weak. Ash-Droid was derived from the general-purpose variant trained on the real-robot DROID dataset, while Ash-Libero was derived from the variant specialized for the simulated tabletop environment LIBERO.

## Hardware and benchmark results

According to Multiverse's own tests, Ash-Droid runs at 230 milliseconds per decision and Ash-Libero at 221 milliseconds on an 8 GB Nvidia Jetson Orin Nano Super card, which draws about 21 watts total. The original π0.5 ran out of memory under the same conditions. On an 8 GB Raspberry Pi 5, with INT8 and SmoothQuant applied to both models, Ash-Droid took 7.1 seconds per decision, while the original took 16.9 seconds. According to the article's author, that is too slow for most closed-loop control.

In simulation tests, Ash-Droid reached a 30.8% success rate on MolmoSpaces (original: 20.5%) and 41.8% on RoboLab (original: 30.6%). Ash-Libero scored 58.1% on LIBERO-PRO (original: 53.7%). These results are the company's own measurements. Success rates were not measured on physical robots, and Multiverse says Ash-Droid's absolute success rates are too low for unsupervised use.

The models are published on Hugging Face. Organizations with annual revenue below $20 million can use them for commercial and non-commercial purposes. Above that threshold, non-commercial use is free, but commercial use requires a license.

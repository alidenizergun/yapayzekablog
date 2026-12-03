---
ref: "2026-12-03-xiaomi-robotlarin-kamera-goruntulerini-duzenleyen-acik-kaynak-modeli-yayimladi"
slug: "xiaomi-releases-open-source-model-that-edits-robot-camera"
title: "Xiaomi releases open-source model that edits robot camera footage"
spot: "Xiaomi has released the 34-billion-parameter Xiaomi-Robotics-U1 under an Apache 2.0 license. The model generates and edits scenes seen from robots' head and wrist cameras."
whyItMatters: "Being able to artificially diversify the demonstration data needed to train robots could offer a way to reduce data collection costs."
keyPoints:
  - "The model generates and edits robot camera footage."
  - "Weights and code were released under the Apache 2.0 license."
  - "Success in unfamiliar environments rose from 11.1% to 82.2%."
byNumbers:
  - value: "34 billion"
    label: "Model parameter count"
  - value: "11.1%"
    label: "Success rate before edited data"
  - value: "82.2%"
    label: "Success rate with edited data"
photoAlt: "a yellow robot sitting on top of a table"
---

Xiaomi has released Xiaomi-Robotics-U1, an open-source model that generates and edits scenes seen from robots' head and wrist cameras. The company shared the model weights, training and inference code, and a technical report on December 2. The model has 34 billion parameters and is available under the Apache 2.0 license.

The model can generate camera footage from a robot's physical state and a scene description, or modify existing footage using natural-language commands. Edits such as adding, removing, replacing and moving objects remain consistent across different camera angles. Developers can thus change the background, lighting and object clutter for each environment without collecting new physical demonstrations.

According to Xiaomi, training with edited demonstrations raised a robot policy's average success rate in environments it had not seen before from 11.1% to 82.2% across five tasks. The tasks include packing fruit, shelving books and charging headphones.

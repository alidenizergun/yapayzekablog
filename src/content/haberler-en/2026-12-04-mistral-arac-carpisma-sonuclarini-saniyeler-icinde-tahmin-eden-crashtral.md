---
ref: "2026-12-04-mistral-arac-carpisma-sonuclarini-saniyeler-icinde-tahmin-eden-crashtral"
slug: "mistral-unveils-crashtral-model-that-predicts-car-crash"
title: "Mistral unveils Crashtral model that predicts car crash outcomes in seconds"
spot: "Mistral has announced Crashtral, which predicts how a car's front end will deform in a frontal crash within seconds. The model was trained on more than 40,000 full-vehicle simulations, and an open-weight preview will arrive in January 2027."
whyItMatters: "Crash simulations are a time-consuming step in vehicle development. If Mistral's model proves out, engineers could test design changes in seconds rather than hours."
keyPoints:
  - "Crashtral was trained on more than 40,000 full-vehicle crash simulations."
  - "The model predicts deformation in a frontal crash within seconds."
  - "The open-weight preview release will be published on Hugging Face in January 2027."
whatsNext: "Mistral will release the open-weight preview on Hugging Face in January 2027. Manufacturers will then be able to fine-tune the model on their own data through the Mistral Forge platform."
byNumbers:
  - value: "40,000+"
    label: "Full-vehicle simulations used in training"
  - value: "1.5 billion"
    label: "Parameters in the largest version"
  - value: "44"
    label: "Simulations needed to reach target accuracy on an unseen truck"
photoAlt: "grayscale photo of volkswagen beetle"
---

Mistral has introduced Crashtral (officially Mistral Crash Dynamics), a new physics-based model that predicts the structural deformation of vehicles during a crash. The model is part of Forged, the family of models the company has built for industry.

Crashtral was trained on more than 40,000 full-vehicle crash simulations covering eight different vehicle designs. According to Mistral, the model predicts structural deformation with millimeter-scale accuracy within seconds. Its largest version has 1.5 billion parameters. Traditional finite element analysis (FEA) simulations, by contrast, take hours on hundreds or thousands of processor cores, and up to 24 hours for detailed models.

According to results the company shared, the model reached target accuracy on a truck it had never seen with 44 simulations; for the best model pretrained on a single vehicle, that number was 108. Reaching benchmark accuracy on a mesh five times finer than the finest one used in training required 18 times fewer simulations.

Automaker Stellantis is evaluating the model by comparing it with its own crash reference data. A possible collaboration with Tata Consultancy Services (TCS) is also being explored as part of a feasibility study on industrial crash engineering workflows.

For now, the model supports only frontal crashes; side and rear-impact versions are under development. Mistral is also researching physics-based models for external aerodynamics and thermal management of electronic devices.

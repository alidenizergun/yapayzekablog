---
ref: "2026-12-15-neuralwatt-veri-merkezlerinin-yapay-zeka-kapasitesini-ek-enerji-olmadan"
slug: "neuralwatt-raises-7-million-for-software-that-boosts"
title: "Neuralwatt raises $7 million for software that boosts AI capacity in data centers without extra power"
spot: "Neuralwatt says its software, which adjusts GPU power consumption in real time, lets data centers run more inference workloads on the same electricity. The startup has raised $7 million in seed funding."
whyItMatters: "A shortage of electricity is one of the main obstacles to growing AI infrastructure, which is why software that gets more work out of existing hardware is drawing attention. For now, the figures are the company's own claims."
keyPoints:
  - "Neuralwatt raised $7 million in seed funding led by Blue Bear Capital."
  - "The software adjusts GPU power draw every 100 milliseconds."
  - "In a trial, a server cluster used 23.3% less power without slowing service."
byNumbers:
  - value: "$7 million"
    label: "Seed funding"
  - value: "23.3%"
    label: "Power savings in trial"
  - value: "100 milliseconds"
    label: "GPU power adjustment interval"
dealAmount: "$7 million"
---

Neuralwatt, which develops energy efficiency software for data centers, has raised $7 million in seed funding led by Blue Bear Capital. Turda Powerhouse Ventures, Remarkable Ventures Climate, Translink Capital and Banyan Ventures also took part. The investment was announced in information the company gave TechCrunch exclusively.

The company claims that if its software were installed in all data centers that run inference workloads, it could double usable computing capacity without increasing electricity demand. This is the company's own claim.

The approach is based on the fact that most GPUs do not run at full speed and work more efficiently at partial load. Rather than prioritizing raw speed, Neuralwatt targets energy efficiency: it slows GPUs when demand is low while keeping response times within committed limits. Its core product, Optimize, consists of dedicated "power managers" that adjust the power draw of GPUs every 100 milliseconds. The Deploy product adds this to existing data centers, while Cloud routes AI requests to the data centers that can process them most efficiently.

According to the company, in a recent trial with Mercury Computing and a large U.S. electric utility, a server cluster used 23.3% less power without slowing service.

Co-founders CEO Chad Gibson and CTO Scott Chamberlain met at Microsoft. Their goal is to offer smaller data center operators tools similar to those used by large cloud companies.

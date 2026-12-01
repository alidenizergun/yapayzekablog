---
ref: "2026-12-01-aws-ve-nvidia-vera-rubin-tabanli-amazon-ec2-sunucularini"
slug: "aws-and-nvidia-make-vera-rubin-based-amazon-ec2"
title: "AWS and Nvidia make Vera Rubin-based Amazon EC2 servers generally available"
spot: "Amazon EC2's P7 UltraServers powered by Vera Rubin NVL72 systems and P7-Rubin servers with Rubin GPUs are now generally available. Nvidia promises a 2.3x to 2.6x increase in GPU compute over the previous generation."
whyItMatters: "Cloud access to Nvidia's next-generation GPUs is now generally available, so companies can train and run inference on large models without buying hardware. The performance figures are based on Nvidia's own statements."
keyPoints:
  - "P7-VeraRubin UltraServers and P7-Rubin servers are now generally available on Amazon EC2."
  - "Nvidia promises a 2.3x to 2.6x increase in GPU compute over the previous generation."
  - "In Nvidia's initial benchmarks, Amazon's new open-weight model Ergo performed 10 times better on Vera Rubin than on GB300."
byNumbers:
  - value: "2.3x"
    label: "GPU compute of P7-VeraRubin compared with P6e-GB300"
  - value: "2.6x"
    label: "GPU compute of P7-Rubin compared with P6-B300"
  - value: "10x"
    label: "Performance gain for Ergo on Vera Rubin"
photoAlt: "a close up of a bunch of wires in a rack"
---

Nvidia and Amazon Web Services (AWS) announced on December 1 at the AWS re:Invent conference that Amazon EC2 P7 UltraServers and servers powered by Nvidia's Vera Rubin platform are now generally available. The offering includes P7-VeraRubin UltraServers based on Vera Rubin NVL72 systems, and P7-Rubin servers with Rubin GPUs.

According to Nvidia, P7-VeraRubin UltraServers deliver 2.3x the GPU compute of the previous-generation P6e-GB300 UltraServers, while P7-Rubin servers deliver 2.6x the GPU compute of P6-B300 servers. The servers support models with up to roughly 1 trillion parameters and post-training with reinforcement learning. In Nvidia's initial benchmarks, Amazon's new open-weight model Ergo performed 10 times better on Vera Rubin than on GB300.

On the software side, the announcement includes steps as well: Amazon SageMaker HyperPod Inference now supports Nvidia Dynamo, and Nemotron 3.5 Super VL is available through Amazon SageMaker JumpStart.

Among customers, Datadog is using Vera Rubin to train and run inference for its own models, Toto and Scout. Salesforce expects Dynamo to improve multi-GPU utilization and latency predictability. The announcement does not specify the number of GPUs in the servers or which AWS regions will host them.

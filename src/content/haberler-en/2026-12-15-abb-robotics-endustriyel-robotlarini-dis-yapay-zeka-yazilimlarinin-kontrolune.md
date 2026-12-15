---
ref: "2026-12-15-abb-robotics-endustriyel-robotlarini-dis-yapay-zeka-yazilimlarinin-kontrolune"
slug: "abb-robotics-opens-industrial-robots-to-external-ai"
title: "ABB Robotics opens industrial robots to external AI software"
spot: "ABB Robotics has unveiled the OmniCore RobotDriver library, which lets external software control OmniCore robots and record motion data. The data could be used to train AI models."
whyItMatters: "Robot makers are making it easier for developers of foundation models to test their own AI software on real robots and collect training data."
keyPoints:
  - "ABB announced RobotDriver, which opens OmniCore robots to control by external software."
  - "The library can record motion data for AI training."
  - "The feature works only with RobotWare 8 and the EGMC option."
---

ABB Robotics has released OmniCore RobotDriver, a client library that allows external software to control supported OmniCore industrial robots and collaborative robots (cobots) and to record motion data. The product was announced in Zurich.

The library offers official C++ and Python interfaces, along with a ROS 2 driver. The Python interface can turn natural-language tasks into robot commands through agent-based AI tools; these agents can monitor, schedule and send commands to the robot. Motion is still executed by the robot controller.

There are three control modes. In Command Stream mode, the external software generates a sequence of motion commands instead of a RAPID program. Position Guidance mode provides low-latency control at a 4 ms sampling rate. Position Stream mode provides time-stamped feedback on joint positions, velocities and torques; ABB says this high-frequency data can be recorded as real-world motion data for AI training.

The feature requires the EGMC RobotWare option and is supported only on RobotWare 8. ABB stresses that commands, position feedback and communication timeouts cannot be treated as safety functions, and that independent, safety-rated protection is required. The company also notes that the release is new and that functions and limitations may change.

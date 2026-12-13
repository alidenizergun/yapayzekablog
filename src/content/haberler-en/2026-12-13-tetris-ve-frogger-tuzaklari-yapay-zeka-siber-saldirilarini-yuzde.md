---
ref: "2026-12-13-tetris-ve-frogger-tuzaklari-yapay-zeka-siber-saldirilarini-yuzde"
slug: "tetris-and-frogger-traps-slowed-ai-cyberattacks-by"
title: "Tetris and Frogger traps slowed AI cyberattacks by 21%"
spot: "Security firm Tracebit placed classic games in front of attacking AI agents. When the agents got caught up in the games, they completed 21% fewer of their targets and the assessment took longer."
whyItMatters: "Simple traps that stall attacking agents could add a layer that gives defenders time to respond. The results come from an experimental setting."
keyPoints:
  - "Tracebit planted Tetris-, Space Invaders- and Frogger-style games in an AWS environment."
  - "Agents were diverted from the actual target when they wrote programs to play the games."
  - "Verified targets fell by an average of 21%."
byNumbers:
  - value: "21%"
    label: "Decrease in completed targets"
  - value: "2.7x"
    label: "Increase in assessment time"
photoAlt: "keyboard, computer, technology, light, colorful"
---

Researchers at security firm Tracebit tested whether they could use games to distract offensive AI agents. The study was also covered by BleepingComputer.

The agents were asked to conduct a security vulnerability assessment in an Amazon Web Services environment. The researchers placed games inspired by classics such as Tetris, Space Invaders and Frogger in the environment, and left messages saying those who won the game would be given an access key.

The agents were drawn in by the games: they wrote programs to play them, searched for shortcuts and at times mistook the game for the actual target. More advanced agents sometimes recognized that it was a distraction and moved on.

Across models and experiments, on average, 21% fewer verified targets were completed, the assessment time was 2.7 times longer, and model spending was found to have doubled.

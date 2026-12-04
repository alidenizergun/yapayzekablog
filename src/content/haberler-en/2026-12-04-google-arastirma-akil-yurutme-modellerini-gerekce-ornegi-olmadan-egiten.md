---
ref: "2026-12-04-google-arastirma-akil-yurutme-modellerini-gerekce-ornegi-olmadan-egiten"
slug: "google-research-unveils-method-to-train-reasoning-models"
title: "Google Research unveils method to train reasoning models without rationale examples"
spot: "Google Research introduced \"commitment tuning,\" a method that can train reasoning models using only question-answer pairs. The method skips the usual supervised fine-tuning stage, and its results rely solely on text-based question-answering tests."
whyItMatters: "Collecting hand-written rationale examples is expensive; this method aims to make training possible using only question-answer data. However, the findings are limited to small models and three text tests."
keyPoints:
  - "The method trains using only question-answer pairs, with no rationale examples."
  - "Standard GRPO-based RLVR failed to escape the initial plateau on any model."
  - "Results rely solely on three text-based question-answering tests."
byNumbers:
  - value: "1.5 to 29.7 points"
    label: "GARL's lead in majority voting"
  - value: "3.6 to 43.6 points"
    label: "GARL's lead in pass@16"
  - value: "20%"
    label: "Training data with deliberately swapped answers"
---

Google Research introduced a post-training method called "commitment tuning" on December 4, 2026. The method aims to train reasoning models using only question-answer pairs, without rationale examples written by hand. The study comes from Chu-Cheng Lin and Eugene Ie of Google Cloud.

The method's algorithm is GARL (Gradient-Amplified RL). Instead of the conventional supervised fine-tuning stage, it uses a single-stage reinforcement learning step that amplifies the gradient for each example. The model generates its own reasoning traces, and the influence of examples that yield the correct answer is adjusted according to their probability of success. The q parameter, between 0 and 1, sets the strength of this adjustment: q=0 corresponds to standard reinforcement learning with verifiable rewards.

## Results

The researchers tested the method on Qwen 3 (0.6 billion and 8 billion parameters) and Gemma 4 E4B across the FinQA, HotPotQA and MuSiQue tests. Standard RLVR with GRPO failed to escape the initial plateau for any model or test. When the q value was chosen using validation data, GARL outperformed prompt-guided and reward-shaped GRPO in every model and test: a gap of 1.5 to 29.7 points in majority voting and 3.6 to 43.6 points in pass@16.

When 20% of the FinQA training data was deliberately corrupted with wrong answers, Qwen 3 0.6B's pass@1 score at q=1 fell 29% in relative terms (from 21.9 to 15.6). At q=0.75, the drop was no more than 3% on every metric.

The evidence is limited to text-based question answering and three model configurations. No universal q value was found, because the value needed to escape the initial plateau varies by model and test. Robotics, multimodal control and science are cited as target domains but were not tested.

---
ref: "2026-12-01-microsoft-arastirmasi-yapay-zekanin-unuttugu-bilgiler-akilli-sorularla-geri"
slug: "microsoft-study-smart-questions-can-recover-information-ai"
title: "Microsoft study: Smart questions can recover information AI models 'forgot'"
spot: "A study by Microsoft Research and the University of Massachusetts found that models which appear to have successfully forgotten information on standard tests still leaked it under targeted attacks. Attack success rates for fine-tuning-based methods ranged from 72.8% to 84.3%."
whyItMatters: "The study shows that a high forgetting score does not prove information has actually been erased. For personal data deletion requests, models may need to be tested with adversarial probes."
keyPoints:
  - "Unlearning methods that appeared successful on standard tests leaked information under targeted attacks."
  - "Attack success rates for weight-modifying methods ranged from 72.8% to 84.3%."
  - "For the unprotected model, the rate was 87.5%."
byNumbers:
  - value: "72.8-84.3%"
    label: "Attack success rate for weight-modifying methods"
  - value: "87.5%"
    label: "Attack success rate for the unprotected model"
photoAlt: "books, library, education, knowledge, book"
---

Microsoft Research published a study on November 30 testing whether AI models truly forget specific information. Conducted with the University of Massachusetts Amherst, the research found that standard tests can overstate how well models forget.

The researchers used the TOFU benchmark, which consists of biographies of 200 fictional authors, and the Llama-3.2-3B-Instruct model. The model was asked to forget 2, 10 or 20 authors. Six different unlearning methods were tested. Four of them modify the model's internal weights, while two work only at the prompt level.

On clean questions, the forget quality of the weight-modifying methods NPO, SimNPO and AltPO ranged from 0.919 to 0.999. However, in tests using eight attack types, including role-playing, claims of authority and rephrasing the question, the attack success rate for weight-modifying methods ranged from 72.8% to 84.3%. For the unprotected base model, the rate was 87.5%. In other words, unlearning reduced leakage by only 3.2 to 14.7 percentage points. The most effective attacks were prompt injections resembling authority claims and system instructions.

In an experiment where the same questions were asked in seven other languages, leakage remained at about 3%. The study also has limitations: it used only a 3-billion-parameter model and synthetic biographies.

---
title: "Brain dynamics after focused ultrasound in Parkinson's disease"
date: 2026-06-01
role: "Research intern · McKeown Lab, UBC"
place: "Vancouver, Canada"
dates: "Jun 2026 – Aug 2026"
filters: ["Neuro", "AI & ML"]
excerpt: "Modeled rs-fMRI dynamics in Parkinson tremor patients following focused ultrasound treatments using a Koopman VAE with a Transformer encoder."
keywords: "Parkinson's disease tremor, rs-fMRI, low-intensity focused ultrasound, Koopman operator, variational autoencoder, Transformer encoder, perturbation analysis, PyTorch"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/lifus-brain-dynamics/delta-c-by-roi.jpg
    caption: "Change in control gain by region, pooled across leave-one-subject-out folds and split by target and treatment order."
  - src: /images/projects/lifus-brain-dynamics/c-across-treatments.jpg
    caption: "Control gain across all four stages of the crossover, normalized so that the first pre-treatment value sits at zero."
  - src: /images/projects/lifus-brain-dynamics/var-baseline.jpg
    caption: "Change in region-to-region coupling recovered by a first-order vector autoregression baseline, pooled across both targets."
  - src: /images/projects/lifus-brain-dynamics/delta-k.jpg
    caption: "Difference in region-to-region latent coupling between the post-sonication and pre-sonication models."
  - src: /images/projects/lifus-brain-dynamics/training-loss.jpg
    caption: "Training and validation loss for the full model, with the best epoch marked: total loss, reconstruction loss, the two KL terms and the classification loss."
  - src: /images/projects/lifus-brain-dynamics/stability-perturbation.jpg
    caption: "Stability check on one held-out subject, with lh_GPe held perturbed from timepoint 120 to the end of the scan: the perturbed prediction is shown against the unperturbed prediction and the raw BOLD signal in all 24 regions."
---

**Keywords:** Parkinson's disease tremor, rs-fMRI, low-intensity focused ultrasound, Koopman operator, variational autoencoder, Transformer encoder, perturbation analysis, PyTorch

## The question

Tremor is present in approximately 75% of patients with Parkinson's disease and remains among the least understood symptoms of the disorder. It is exacerbated by stress, anxiety and cognitive load, correlates poorly with dopaminergic status, and responds less consistently to treatments such as Levodopa than do bradykinesia and rigidity.

The prevailing account of its origin is the dimmer-switch model, in which the basal ganglia act as the switch that initiates tremor and the cerebello-thalamo-cortical circuit acts as the dimmer that sustains it and sets its amplitude. Effective treatment must therefore reach both circuits.

Low-intensity focused ultrasound provides non-invasive access to either circuit, which raises the question of which target to stimulate. The ventral intermediate nucleus (VIM) is the established target, but its connectivity lies almost entirely within the cerebello-thalamo-cortical circuit, so it may address the postural component of tremor rather than the rest-tremor component that is more characteristic of Parkinson's disease. The zona incerta has been proposed as an alternative, on the grounds that it connects to both circuits.

A previous study in this cohort reported a clear behavioural difference between VIM and ZI sonication, yet its imaging analysis, based on static functional connectivity and fALFF, identified little corresponding signature.

The question addressed here is whether LIFUS produces a network-level reorganization of brain dynamics that a static, region-restricted connectivity analysis is structurally unable to detect.

## What I did

I implemented a Koopman operator-based variational autoencoder with a Transformer encoder (BRICK) from its published formulation in order to model rs-fMRI dynamics in 19 patients with Parkinson's disease receiving low-intensity focused ultrasound (LIFUS) at two targets, the ventral intermediate nucleus and the zona incerta.

The Koopman framework lifts nonlinear dynamics into a higher-dimensional space in which they evolve linearly, so that a single fixed matrix K propagates the brain state forward. This formulation cannot by itself account for a response to an external stimulus, nor for the deviation of an individual patient from the population. BRICK introduces a control term: at each timestep the state is the autonomous evolution K·g plus a correction C·u estimated from the observed BOLD signal. K captures the shared rules governing the evolution of brain states, while C captures the gain on each patient's own spontaneous signal. Sonication effect is therefore expected to be expressed in C.

This architecture was chosen over a neural network deliberately due to its spatio-temporal interpretability, and ability to be decomposed into specific regional or temporal contributions. The objective here was to localize sonication-driven change region by region.

A hyperparameter sensitivity study was conducted using coordinate descent and Pareto frontier analysis.

The model's latent control mechanism was quantified through targeted signal perturbation and variance decomposition, and its learned connectivity structure was validated against independent neuroanatomical literature.

Model output was benchmarked against a vector autoregression (VAR) baseline using paired t-tests with Benjamini-Hochberg FDR correction, yielding effect sizes approximately 1.8 times larger than those of the baseline.

The analysis was run leave-one-subject-out across all 19 patients and 24 regions of interest. Three folds were excluded because held-out reconstruction loss exceeded that of the remaining folds by a factor of 25 to 100, indicating that the model failed to converge when those subjects were held out.

## What I found

**I identified an order-dependent priming effect in brain network dynamics, where the first LIFUS treatment altered the brain's response to a subsequent treatment.** In VIM-first patients, control gain increased in 24 of 24 regions following treatment and continued to increase through the washout period in 19 of 24, indicating a durable effect that may still have been developing when the second treatment began. The subsequent ZI treatment reduced control gain in 22 of 24 regions, with 3 falling below the original baseline. ZI-first patients showed a more mixed response, and the washout period largely returned them to baseline, which suggests that four hours of washout is sufficient for several regions following ZI stimulation.

Both observations are consistent with the behavioural findings already reported in this cohort, in which stimulating either target second produced smaller or reversed improvements relative to stimulating it first.

**Distinct neural signatures for each stimulation target were consistent with leading theoretical models of Parkinsonian tremor.** VIM-first patients showed consistent increases in lh_GPe, lh_cerebellum_dentate, lh_vim, rh_Ca, rh_GPi and rh_Pu, and ZI-first patients in lh_postcentral, lh_precentral, lh_superiorfrontal and lh_Ca. No region reached statistical significance at this sample size, although sign concordance within a group exceeded 79% for several regions.

**VIM and ZI stimulation were expressed in different components of the model.** VIM effects were stronger in the control gain and ZI effects in the latent coupling, which would indicate that sonication primarily increases spontaneous signal generation at VIM and primarily alters network propagation at ZI.

**BRICK recovered more structure than the standard method on the same data.** Neither method survived FDR correction, but the median Cohen's |d| obtained with BRICK was approximately 1.8 times that of the VAR baseline, and one region survived for ZI where the baseline recovered none. Both analyses are underpowered at N = 19: a power analysis indicates that detecting an effect at 80% power would require a Cohen's d of 1.106, six to seven times the baseline's observed median.

**The learned structure is anatomically plausible.** Ranking each region by total coupling and comparing the ranking against the literature, regions described as highly connected ranked higher on average. lh_GPe ranked first, consistent with its description as a central basal ganglia hub, and lh_Pu ranked last, consistent with the comparatively localized connectivity of the putamen. Two departures from this pattern are informative rather than problematic: rh_STH ranked 19th of 24 despite the subthalamic nucleus being an established hub, which is consistent with reports of reduced STN-sensorimotor connectivity in Parkinson's disease; and coupling was asymmetric between hemispheres, consistent with the asymmetry of the disease and with the fact that every sonication target in this cohort was in the left hemisphere.

A manuscript is in preparation.


<!--
Starting notes from your CV (not shown on the site):
- Implemented a Koopman operator-based variational autoencoder with a Transformer encoder (BRICK, https://pmc.ncbi.nlm.nih.gov/articles/PMC12628071/) from its published formulation, to model rs-fMRI dynamics in 19 Parkinson's disease patients receiving Low-Intensity Focused Ultrasound (LIFUS) at two targets (VIM, zona incerta).
- Conducted a hyperparameter sensitivity study using coordinate descent and Pareto frontier analysis.
- Quantified the model's latent control mechanism through targeted signal perturbation and variance decomposition, then validated the model's learned connectivity structure against independent neuroanatomical literature.
- Benchmarked model output against a Vector Autoregression (VAR) baseline using paired t-tests with Benjamini-Hochberg FDR correction, demonstrating ~1.8x larger effect sizes than VAR baseline.
- Identified an order-dependent priming effect in brain network dynamics, where the first LIFUS treatment altered the brain's response to a subsequent treatment. Distinct neural signatures for each stimulation target were consistent with leading theoretical models of Parkinsonian tremor.
- Manuscript in preparation: Oger N.*, Ling Q.*, ..., McKeown M.J. Gain dynamics in the pallidum, zona incerta and sensorimotor cortex track tremor improvement after thalamic and incertal ultrasound stimulation in Parkinson's disease (*co-first authors).
- Code: add the link to your BRICK repo.
-->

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

Parkinsonian tremor appears in roughly 75% of patients and is one of the least understood symptoms of the disease. It increases with stress, anxiety and cognitive load, correlates poorly with dopamine levels, and responds less reliably to Levodopa than bradykinesia or rigidity do.

The current theory for where it comes from is the dimmer-switch model. The basal ganglia act as the switch that starts tremor, and the cerebello-thalamo-cortical circuit acts as the dimmer that sustains it and sets its amplitude. That makes it hard to treat, because a treatment has to reach both.

Low-intensity focused ultrasound is a non-invasive way to reach either one. The question is which target to use. The ventral intermediate nucleus (VIM) is the established one, but its connectivity sits almost entirely in the CTC circuit, so it may handle the postural component of tremor and not the rest-tremor component that is more distinctive of Parkinson's. The zona incerta has been proposed instead, because it connects to both circuits.

A previous study in this cohort found a clear behavioural difference between sonicating VIM and sonicating ZI, but its imaging analysis, which used static functional connectivity and fALFF, found little corresponding signature. Both of those metrics collapse a whole scan into one number per region or region pair, and tremor is not a static phenomenon.

So: does LIFUS produce a network-level reorganization of brain dynamics that a static, region-restricted connectivity analysis is structurally unable to detect?

## What I did

Implemented a Koopman operator-based variational autoencoder with a Transformer encoder (BRICK) from its published formulation, to model rs-fMRI dynamics in 19 Parkinson's disease patients receiving Low-Intensity Focused Ultrasound (LIFUS) at two targets (VIM, zona incerta).

The Koopman framework lifts nonlinear dynamics into a higher-dimensional space where they evolve linearly, so a single fixed matrix K can propagate the brain state forward. That alone has no way to account for a response to an external stimulus, or for one patient deviating from the population. BRICK adds a control term: at each timestep the state is the autonomous evolution K·g plus a correction C·u estimated from the observed BOLD signal. K captures the shared rules governing how brain states evolve. C captures the gain on each patient's own spontaneous signal. Sonication should show up in C.

The choice of this architecture over a neural network was deliberate. A network can model richer nonlinear structure but cannot be decomposed back into regional or temporal contributions, and the whole point here is to localize sonication-driven change region by region.

Conducted a hyperparameter sensitivity study using coordinate descent and Pareto frontier analysis.

Quantified the model's latent control mechanism through targeted signal perturbation and variance decomposition, then validated the model's learned connectivity structure against independent neuroanatomical literature.

Benchmarked model output against a Vector Autoregression (VAR) baseline using paired t-tests with Benjamini-Hochberg FDR correction, demonstrating ~1.8x larger effect sizes than VAR baseline.

Analysis ran leave-one-subject-out across all 19 patients, over 24 regions of interest. Three folds were dropped because held-out reconstruction loss came out 25 to 100 times higher than the rest, meaning the model failed to converge when those subjects were held out.

## What I found

**Identified an order-dependent priming effect in brain network dynamics, where the first LIFUS treatment altered the brain's response to a subsequent treatment.** In VIM-first patients, control gain increased in 24 of 24 regions after the treatment and kept increasing through the washout period in 19 of 24, so the effect was durable and possibly still building when the second treatment began. The subsequent ZI treatment then decreased it in 22 of 24 regions, with 3 dropping below the original baseline. ZI-first patients were more mixed, and the washout largely returned them to baseline, which suggests 4 hours is enough washout for several regions after ZI.

Both of those track the behavioural findings already reported in this cohort, where stimulating either target second produced smaller or reversed improvements than stimulating it first.

**Distinct neural signatures for each stimulation target were consistent with leading theoretical models of Parkinsonian tremor.** VIM-first showed consistent increases in lh_GPe, lh_cerebellum_dentate, lh_vim, rh_Ca, rh_GPi and rh_Pu. ZI-first showed increases in lh_postcentral, lh_precentral, lh_superiorfrontal and lh_Ca. No region reached statistical significance at this sample size, but sign concordance within a group passed 79% for several regions.

**VIM and ZI show up in different parts of the model.** VIM effects were stronger in the control gain, ZI effects in the latent coupling. That would mean sonication mostly increases spontaneous signal generation at VIM, and mostly changes network propagation at ZI.

**BRICK recovers more than the standard method does on the same data.** Neither method survived FDR correction, but BRICK's median Cohen's |d| was about 1.8 times the VAR baseline's, and it found one surviving region for ZI where VAR found none. Both are underpowered at N=19: a power analysis says detecting an effect at 80% power here would need a Cohen's d of 1.106, which is 6 to 7 times VAR's observed median.

**The learned structure is anatomically plausible.** Ranking each region by total coupling and comparing against the literature, regions described as highly connected ranked higher on average. lh_GPe came out first, matching its description as a central basal ganglia hub, and lh_Pu came out last, matching the putamen's comparatively localized connectivity. Two outliers are interesting rather than worrying: rh_STH ranked 19th of 24 despite the subthalamic nucleus being a known hub, which matches reports of reduced STN-sensorimotor connectivity in Parkinson's; and coupling was asymmetric between hemispheres, which fits the asymmetry of the disease and the fact that every sonication target here was left-hemisphere.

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

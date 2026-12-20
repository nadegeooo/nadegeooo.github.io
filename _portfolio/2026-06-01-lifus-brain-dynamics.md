---
title: "Brain dynamics after focused ultrasound in Parkinson's disease"
collection: portfolio
date: 2026-06-01
dates: "Jun 2026 – Aug 2026"
filters: ["Neuro", "AI & ML"]
excerpt: "A Koopman VAE with a Transformer encoder, implemented from scratch, to model rs-fMRI dynamics after focused ultrasound."
keywords: "Koopman operator, variational autoencoder, Transformer, rs-fMRI, low-intensity focused ultrasound, Parkinson's disease, perturbation analysis, PyTorch"
# To add your image: put it in images/projects/ and remove the # from the lines below.
# image: /images/projects/lifus-brain-dynamics.jpg
# header:
#   teaser: projects/lifus-brain-dynamics.jpg
---

{% if page.image %}<img src="{{ page.image | relative_url }}" alt="" class="project-image">{% endif %}

**Keywords:** Koopman operator, variational autoencoder, Transformer, rs-fMRI, low-intensity focused ultrasound, Parkinson's disease, perturbation analysis, PyTorch

## The question


## What I did


## What I found


## What broke and what I learned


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

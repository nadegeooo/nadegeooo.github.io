---
title: "EEG functional connectivity in neuropsychiatric clinical trials"
date: 2025-06-01
role: "Data analyst · Biotrial"
place: "Rennes, France"
dates: "Jun 2025 – Aug 2025"
filters: ["Neuro", "Signal processing"]
excerpt: "Studied EEG connectivity across depression, Alzheimer's and schizophrenia datasets within a clinical trials context (Biotrial)."
keywords: "EEG, functional connectivity, coherence, PLI, wPLI, PLV, volume conduction, Bland-Altman, BESA, depression, Alzheimer's disease, schizophrenia"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/eeg-connectivity/poster.jpg
    caption: "Poster on the electrode count comparison, presented at Biotrial Neuroscience."
  - src: /images/projects/eeg-connectivity/montage.png
    caption: "Montage diagram showing which electrodes were kept and which were removed for the comparison."
  - src: /images/projects/eeg-connectivity/bland-altman-coherence.png
    caption: "Bland-Altman comparison of coherence between the two electrode counts. The mean difference is negative and the spread widens as values increase."
  - src: /images/projects/eeg-connectivity/coherence-over-time.png
    caption: "Average connectivity over time at both electrode counts. The values differ, the trend does not."
---

**Keywords:** EEG, functional connectivity, coherence, PLI, wPLI, PLV, volume conduction, Bland-Altman, BESA, depression, Alzheimer's disease, schizophrenia

## The question

EEG records brain activity through electrodes on the scalp. It has high temporal resolution, it is cheap compared to MRI, it is safe and painless, and it is portable. That is why clinical trials use it.

Different brain regions serve different functions. Studying the connectivity between them helps us understand how the brain communicates and works as a whole. Functional connectivity is the part I worked on: do disjoined regions co-activate?

Two problems sit underneath that. First, which metric do you use? Coherence, PLV, PLI and wPLI all measure coupling, and they measure it differently. Some are much easier to fool with volume conduction, where one source is picked up by two electrodes and looks like a connection between them.

Second, how many electrodes do you need? A clinical-grade cap is faster to set up and more comfortable for a patient who comes back for repeated sessions. That only helps if the numbers still mean something.

## What I did

Analyzed EEG functional connectivity across three neuropsychiatric clinical datasets (MDD, Alzheimer's disease, schizophrenia), identifying region-specific disruptions relevant to disease classification and early pharmacological effect.

Conducted a mathematical review of the connectivity metrics (coherence, PLI, wPLI, PLV) to evaluate vulnerability to volume conduction, lag sensitivity and statistical reliability. The findings informed the selection of optimal metrics for a streamlined analysis pipeline. That meant working through the Fourier transform and the Morlet wavelet underneath them, not just reading off the definitions.

Evaluated trade-offs between high-density (56-channel) and clinical-grade (28-channel) EEG systems. The same recordings were re-run with the extra channels removed, so the two set-ups were compared on identical data and not on different patients. Agreement was tested with paired t-tests on absolute values and on slopes, and with Bland-Altman plots. A montage diagram was drawn to make clear which electrodes were kept and which were removed.

Preprocessing and source reconstruction in BESA Research, segmentation into 2-second epochs, then the metrics in BESA Connectivity.

Optimized the EEG processing pipeline, reducing runtime from 3+ hours to 30 minutes and eliminating RAM crashes, mostly by rewriting the MATLAB code in Python. Wrote the mode opératoire so the rest of the team could run it.

## What I found

**Electrode count changes the values, not the trends.** The mean difference between the two set-ups was negative for all four metrics, so the lower electrode count gives higher connectivity values. The p-values are significant between absolute value pairs, but not between slope pairs. Absolute values are altered; temporal and spatial trends are largely preserved. So a clinical-grade cap works if you are studying relative trends over time. It does not work if you want to compare absolute values against a trial run at a different electrode count.

Most values fell within ±0.1 of each other for coherence and PLV, and within ±0.05 for PLI and wPLI. Between 4 and 6 per cent of points fell outside the limits of agreement. The Bland-Altman plots funnel: the spread widens as the mean increases, so the larger values are the least reliable.

**PLI and wPLI held up best.** They had the smallest mean differences between set-ups, which fits their lower variance. They are also the two metrics built to discount zero-lag connections, which is exactly what volume conduction produces.

**The disruptions were region-specific, and they were not the same disruptions.** In Alzheimer's, coherence and PLV were decreased in all areas except RAG-RLatTemp and RAG-mPFC, where theta PLI and wPLI went up instead. In schizophrenia, PCC-RAG increased in alpha and theta, consistently across PLI and wPLI and to a lesser degree in coherence and PLV. In MDD, delta coherence was lower than in healthy controls.

**The treatment showed up in LLatTemp-PCC connectivity**, with the greatest difference in alpha and less in delta. Placebo patients did not show significant differences. But doses were averaged across patients and differed between the healthy and MDD groups, and the two studies used different electrode counts and different post-dose timepoints. So this is a direction, not a measurement.

Questions I left with. These are population averages, so what happens if you look at individual patients and compare against who reported better outcomes? This was only the default mode network, so do the central executive and salience networks show the same thing? And preprocessing choices vary between operators, which limits how far any of these numbers travel between studies.

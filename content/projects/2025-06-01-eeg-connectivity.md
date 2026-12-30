---
title: "EEG functional connectivity in neuropsychiatric clinical trials"
date: 2025-06-01
role: "Data analyst · Biotrial"
place: "Rennes, France"
dates: "Jun 2025 – Aug 2025"
filters: ["Neuro", "Signal processing"]
excerpt: "Studied EEG connectivity across depression, Alzheimer's and schizophrenia datasets within a clinical trials context."
keywords: "EEG, functional connectivity, BESA, clinical trials, depression, Alzheimer's disease, schizophrenia"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/eeg-connectivity/poster.jpg
    caption: "Poster on the electrode count comparison, presented at Biotrial Neuroscience."
  - src: /images/projects/eeg-connectivity/bland-altman-coherence.png
    caption: "Bland-Altman comparison of coherence between the two electrode counts. The mean difference is negative and the spread widens as values increase."
  - src: /images/projects/eeg-connectivity/mdd-pre-post-coherence.png
    caption: "Change in coherence for MDD patients, baseline against 2.5 hours post-dose, by channel pair and frequency band. LLatTemp-PCC (pink) falls in every band."
  - src: /images/projects/eeg-connectivity/llattemp-pcc-post-treatment.png
    caption: "Pre- to post-treatment change in LLatTemp-PCC across all four metrics, at one hour and at one hour forty. Treated MDD patients (green) move further than treated or placebo controls."
  - src: /images/projects/eeg-connectivity/dose-response-coherence.png
    caption: "Change in beta coherence in LLatTemp-PCC by dose. The largest decrease falls between 100 and 220 mg, with smaller changes at the low and high ends."
  - src: /images/projects/eeg-connectivity/ad-vs-hc-coherence.png
    caption: "Coherence in Alzheimer's patients minus healthy controls. Almost every channel pair decreases; RAG-RLatTemp and RAG-mPFC are the exceptions."
---

**Keywords:** EEG, functional connectivity, BESA, clinical trials, depression, Alzheimer's disease, schizophrenia

## The question

Clinical trials lean on EEG for its millisecond resolution, its portability and its low cost. At Biotrial, a contract research organisation hired by pharma companies to run their trials, the standard set-up was a 56-electrode cap. However, these caps present a bottleneck in the process, as they take a long time to fit and can be uncomfortable for participants. Clinical-grade 28-electrode caps are quicker and more comfortable, but present a reduction in the collected data. This study aimed to show whether the 56-electrode caps could be substituted with 28-electrode caps without impacting functional connectivity readouts.

## What I did

EEG functional connectivity was compared between a 56-channel recording and the same recording with half the channels removed, so the two set-ups were tested on identical data rather than on different patients. Four metrics were included: coherence, phase locking value (PLV), phase lag index (PLI) and weighted phase lag index (wPLI).

Preprocessing and source reconstruction were done in BESA Research via Morlet wavelet, and the metrics were computed in BESA Connectivity. Agreement between set-ups was tested with paired t-tests on absolute values and on slopes, and with Bland-Altman plots. A montage diagram records which electrodes were kept and which were removed.

The processing pipeline was rewritten from MATLAB to Python, cutting runtime from over three hours to thirty minutes and removing the RAM crashes.

## What I found

**Electrode count changed the absolute values, not the temporal trends.** The mean difference between the two set-ups was negative for all four metrics, so the lower electrode count gives higher connectivity values. So a clinical-grade cap works when studying relative trends over time, but would not work between trial runs with different electrode counts.

Most values fell within ±0.1 of each other for coherence and PLV, and within ±0.05 for PLI and wPLI. Between 4 and 6 per cent of points fell outside the limits of agreement. The Bland-Altman plots funnel: the spread widens as the mean increases, so the larger values are the least reliable.

**PLI and wPLI held up best.** They had the smallest mean differences between set-ups, which fits their lower variance. They are also the two metrics built to discount zero-lag connections, which is exactly what volume conduction produces.

The electrode comparison was completed ahead of schedule, so a second question followed. As EEG implementation during clinical trials was a recent addition to protocols, I was asked to study EEG results from three neuropsychiatric datasets (MDD, Alzheimer's disease and schizophrenia), with the task of testing whether EEG sensitivity was sufficient to separate one condition from another.

**The disease signatures were region-specific, and they were not the same disruptions.** Each patient group was compared against the healthy controls recorded in the same study, channel pair by channel pair and band by band. In Alzheimer's, coherence fell against healthy controls in almost every channel pair and in every band; RAG-RLatTemp and RAG-mPFC were the exceptions, rising instead and most strongly in theta and alpha. In schizophrenia, PCC-RAG increased in alpha and theta, consistently across PLI and wPLI and to a lesser degree in coherence and PLV. In MDD, delta coherence was lower than in healthy controls.

**The treatment effect concentrated in LLatTemp-PCC.** Here the comparison was within patients: connectivity at baseline against connectivity after a dose, for treated MDD patients, treated healthy controls and placebo. That pair fell in every frequency band while the other pairs moved little, and the same pattern held across coherence, PLV, PLI and wPLI. The difference was largest in alpha and beta and smallest in delta. Treated healthy controls moved less, and placebo patients showed no significant difference.

**The dose response was not monotonic.** The same post-dose change in beta coherence was then plotted against dose, across the single and multiple ascending dose arms, from a few milligrams up to 380. Coherence decreased most at doses between 100 and 220 mg, with smaller decreases, and in places slight increases, below 60 mg and above 350 mg. The curve is Gaussian in shape, which is what a biphasic effect looks like: stimulation at low doses, inhibition at high ones. The shape also matched published reports for drugs of the same class, which is how the compound, anonymised in the data, was identified as an antidepressant. A biphasic curve can come from action at two receptors with opposite effects, although later analysis argued against that explanation here.

Those treatment results are a direction, not a measurement. Doses were averaged across patients and differed between the healthy and MDD groups, the two studies used different electrode counts (19 and 28), and the post-dose timepoints were not the same.

Questions I left with. These are population averages, so what happens if you look at individual patients and compare against who reported better outcomes? This was only the default mode network, so do the central executive and salience networks show the same thing? And preprocessing choices vary between operators, which limits how far any of these numbers travel between studies.

---
title: "Heartbeat-evoked potentials and neurofeedback learning"
date: 2026-11-01
role: "Master’s thesis · IRBA"
place: "Brétigny-sur-Orge, France"
dates: "Nov 2026 – present"
filters: ["Neuro", "Signal processing"]
excerpt: "Master's thesis at IRBA studying whether HEP (an EEG marker of cardiac interoception) predicts neurofeedback learning efficiency."
keywords: "neurofeedback, heartbeat-evoked potentials, interoception, EEG, ECG R-peak detection, cardiac field artifact, cluster-based permutation statistics"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/hep-neurofeedback/irba.jpg
    caption: "The IRBA campus at Brétigny-sur-Orge, where the thesis work is carried out."
---

**Keywords:** neurofeedback, heartbeat-evoked potentials, interoception, EEG, ECG R-peak detection, cardiac field artifact, cluster-based permutation statistics

## The question

Interoception is the sense of your own internal bodily signals, and the heartbeat-evoked potential is the EEG marker of it. It is the response locked to each heartbeat, and its amplitude goes up when attention is directed at the heart.

EEG neurofeedback trains people to change their own brain activity by showing it back to them in real time. The persistent problem with it is that a sizeable fraction of people never learn to do it, and there is no reliable way to tell in advance who will. Those non-learners are usually dropped from the analysis, which is part of why the literature on neurofeedback is as mixed as it is.

If learning to control your own brain activity depends on sensing your own internal state, then a marker of interoception should separate the two groups.

So: do heartbeat-evoked potentials distinguish neurofeedback learners from non-learners?

## What I did

Investigating whether heartbeat-evoked potentials (HEPs), an EEG marker of cardiac interoception, distinguish neurofeedback learners from non-learners in a double-blind, placebo-controlled EEG neurofeedback study (N = 101).

Developing an HEP processing pipeline in Python: EEG artifact correction, ECG R-peak detection, R-peak-locked epoching, and cardiac field artifact control, with surrogate-heartbeat quality control.

The cardiac field artifact is the hard part. The heart's own electrical field is picked up by the scalp electrodes at the same time as the brain response, locked to the same event, so anything that looks like an HEP has to be shown not to be the heart. The surrogate-heartbeat check tests exactly that: epoch on times that are not real R-peaks and confirm the effect disappears.

Will validate HEPs against known cardiac-attention and heartbeat-perception effects, then compare neurofeedback learners and non-learners using cluster-based permutation statistics, with exploratory pre/post-training analyses.

## What I found


<!--
Starting notes from your CV (not shown on the site):
- Investigating whether heartbeat-evoked potentials (HEPs), an EEG marker of cardiac interoception, distinguish neurofeedback learners from non-learners in a double-blind, placebo-controlled EEG neurofeedback study (N = 101).
- Developing an HEP processing pipeline in Python: EEG artifact correction, ECG R-peak detection, R-peak-locked epoching, and cardiac field artifact control, with surrogate-heartbeat quality control.
- Will validate HEPs against known cardiac-attention and heartbeat-perception effects, then compare neurofeedback learners and non-learners using cluster-based permutation statistics, with exploratory pre/post-training analyses.
-->

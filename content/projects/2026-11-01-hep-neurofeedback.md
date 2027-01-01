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

Neurofeedback is a closed-loop method in which individuals learn to self-regulate their brain activity from real-time feedback. After six decades of research, and applications ranging from ADHD and epilepsy to cognitive performance, its efficacy remains highly variable, with 30 to 50% of individuals as non-learners. That variability limits the reliability of neurofeedback protocols, and with it their use as clinical and preventive tools.

This work builds on a double-blind, sham-controlled study at IRBA in which healthy adults were trained to increase their individual alpha frequency (IAF), a parieto-occipital rhythm proposed to shape the timing of visual attention. Under an identical protocol, 44% of participants in the neurofeedback group did not increase their IAF.

Attentional capacity and motivation have both been linked to neurofeedback learning, but baseline attentional performance was not systematically associated with learning in this dataset, which points to some other factor.

One candidate is cardiac interoception. Neurofeedback requires the participant to discover, by trial and error, which internal states move the feedback signal in the intended direction, so individuals who process internal signals more precisely may be better able to recognize and reproduce those states. The heartbeat-evoked potential (HEP) is the cortical response time-locked to each heartbeat, and a neural marker of cardiac interoceptive processing.

The question addressed here is whether cardiac interoceptive processing before training differs between individuals who go on to learn and those who do not.

## What I did

EEG and ECG recordings from the sham-controlled study are being reanalyzed. HEP measures are sensitive to preprocessing choices, so the pipeline will be validated against two previously reported effects before the main hypothesis is tested.

- **H1, cardiac attention.** HEP amplitude differs between a heartbeat perception task and a control attention task, with larger amplitudes expected when attention is directed at the heart. The two tasks also differ in visual input, motor demand and eye closure, so the contrast is interpreted with caution.
- **H2, interoceptive accuracy.** HEP amplitude is associated with heartbeat perception accuracy, with larger amplitudes expected in more accurate participants.
- **H3, the main hypothesis.** Learners show larger pre-training HEP amplitudes than non-learners. The HEP is measured before the first neurofeedback session, so such a difference cannot be a result of training. Learners also started from a lower baseline IAF, so the association is tested with that baseline controlled.

The HEP processing pipeline itself is built in Python: EEG artifact correction, R-peak detection, R-peak-locked epoching, and control of the cardiac field artifact, which is locked to the same heartbeats as the HEP and so cannot be separated from it by ordinary artifact removal.

The five-month internship will be focused on this analysis, since the data are already collected.

## What I found


<!--
Starting notes from your CV (not shown on the site):
- Investigating whether heartbeat-evoked potentials (HEPs), an EEG marker of cardiac interoception, distinguish neurofeedback learners from non-learners in a double-blind, placebo-controlled EEG neurofeedback study (N = 101).
- Developing an HEP processing pipeline in Python: EEG artifact correction, ECG R-peak detection, R-peak-locked epoching, and cardiac field artifact control, with surrogate-heartbeat quality control.
- Will validate HEPs against known cardiac-attention and heartbeat-perception effects, then compare neurofeedback learners and non-learners using cluster-based permutation statistics, with exploratory pre/post-training analyses.
-->

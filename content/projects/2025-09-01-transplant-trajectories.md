---
title: "Transplant patient trajectory modeling"
date: 2025-09-01
role: "Capstone · BC Transplant"
place: "Vancouver, Canada"
dates: "Sept 2025 – May 2026"
filters: ["AI & ML"]
excerpt: "Capstone with BC Transplant: predicting kidney graft outcomes with survival and Bayesian joint models."
keywords: "survival analysis, Cox models, linear mixed-effects models, Bayesian joint models (JMbayes2), decision trees, eGFR, kidney transplant, R"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/transplant-trajectories/team-poster.jpg
    caption: "The capstone team at the poster session, with the clinician dashboard running beside the poster."
  - src: /images/projects/transplant-trajectories/poster.jpg
    caption: "Capstone poster: Kidney Graft Failure Trajectory, An ML Approach."
  - src: /images/projects/transplant-trajectories/five-stage.jpg
    caption: "The five-stage pipeline, from a pre-operative Cox model to a time-varying Cox model that updates as new data arrives."
  - src: /images/projects/transplant-trajectories/pipeline.jpg
    caption: "What each stage models, what it takes in and what it passes to the next stage."
  - src: /images/projects/transplant-trajectories/forecast-egfr.jpg
    caption: "Avoiding peeking: eGFR clinically determines graft failure, so near-term values were replaced with a linear mixed-effects forecast."
  - src: /images/projects/transplant-trajectories/hazard-ratios.jpg
    caption: "Hazard ratios from the baseline model across 2,700 patients."
  - src: /images/projects/transplant-trajectories/stratification.jpg
    caption: "Graft survival by predicted risk group, with the number at risk underneath."
  - src: /images/projects/transplant-trajectories/dashboard.jpg
    caption: "The clinician-facing dashboard: a patient's risk category, predicted graft survival curve and model output."
---

**Keywords:** survival analysis, Cox models, linear mixed-effects models, Bayesian joint models (JMbayes2), decision trees, eGFR, kidney transplant, R

## The question


## What I did


## What I found




<!--
Starting notes from your CV (not shown on the site):
- Developed a predictive trajectory model for British Columbia (BC) Transplant to predict transplant outcomes, informing graft failure risk stratification and resource allocation for 300+ annual transplant patients in BC.
- Designed a five-stage prediction pipeline spanning pre-operative risk assessment (Cox), post-transplant eGFR trajectory modeling (spline + LME), baseline and time-varying Cox survival models, and a Bayesian Joint Model (JMbayes2) for dynamic graft failure monitoring.
- Built a clinician-facing dashboard for patient risk visualization and trend analysis for pilot implementation at the University of British Columbia Hospital.
-->

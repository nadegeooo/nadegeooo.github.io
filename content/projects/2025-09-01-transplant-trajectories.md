---
title: "Kidney transplant trajectory modelling"
date: 2025-09-01
role: "Capstone · BC Transplant"
place: "Vancouver, Canada"
dates: "Sept 2025 – May 2026"
filters: ["AI & ML"]
excerpt: "Capstone with BC Transplant: staged survival modelling of kidney graft outcomes, delivered as a risk dashboard for transplant clinicians."
keywords: "survival analysis, kidney transplant, immunology, Cox models, linear mixed-effects models, decision trees"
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
  - src: /images/projects/transplant-trajectories/hazard-ratios.jpg
    caption: "Forest plot of the six-month baseline Cox model: hazard ratio, 95% confidence interval and p-value for each covariate, across 2,700 patients."
  - src: /images/projects/transplant-trajectories/stratification.jpg
    caption: "Graft survival by predicted risk group, with the number at risk underneath."
  - src: /images/projects/transplant-trajectories/dashboard.jpg
    caption: "The clinician-facing dashboard: a patient's risk category, predicted graft survival curve and model output."
  - src: /images/projects/transplant-trajectories/handover-group.jpg
    caption: "Final presentation to the BC Provincial Transplant Immunology Laboratory and invited guests."
---

**Keywords:** survival analysis, kidney transplant, immunology, Cox models, linear mixed-effects models, decision trees

## The question

In British Columbia, nearly 500 patients are waiting for a kidney transplant and more than 4,000 kidney recipients need ongoing follow-up. Eight specialized transplant nephrologists in the province manage them, resulting in a caseload of several hundred patients each. On top of this, allocation is driven by time on the waiting list and blood group rather than by immunological fit. Outside the national program for highly sensitized patients, HLA compatibility is not a routine allocation criterion, and HLA mismatch is a known driver of rejection.

Clinicians need two things. A pre-transplant risk assessment of a donor-recipient pair, and a post-transplant monitoring system that refines its prediction as new clinical data comes in, to flag risk of graft rejection early on. The tools that already exist (iBox, DISPO, UK-DTOP) are either static, or exclude key immunological variables.

BC Transplant commissioned this capstone project, requesting that we design a system that does both: assesses the risk of a donor-recipient pair before transplant, and keep refining that risk afterwards as clinical data such as eGFR measurements, biopsy results, tacrolimus levels and other follow-up measures come in.

## What we did

Given the BC Transplant data, we developed a predictive trajectory model for British Columbia (BC) Transplant to predict transplant outcomes, informing graft failure risk stratification and resource allocation for the 300+ annual transplant patients in BC.

The data came from the BC Transplant PROMIS database, roughly 6,000 patients and 20+ years of records, which left about 2,700 after cohort selection. We tested several types of models including Cox proportional hazards, forest models (random forest, XGBoost), Bayesian joint models and deep learning, and finally settled on a five-stage prediction pipeline.

The five stages follow the patient's clinical timeline rather than forcing one model to do everything. Stage 1 is a static Cox model that scores a donor-recipient pair on their fixed characteristics available before surgery. Stage 2 is a mixed-effects spline with knots at 1 and 3 months, because eGFR fluctuates dramatically while the graft recovers and a linear model would miss it. Stage 3 is a baseline Cox model at six months, combining the static features with eGFR trajectory statistics, biopsy events and tacrolimus variability. Stage 4 is a linear mixed-effects model for the gradual patient-specific decline after six months, corrected for survivorship bias. Stage 5 is a time-varying Cox model with a rolling 6-month lookback window, for continuous monitoring. Each stage passes its risk score to the next.

Following this, we built a clinician-facing dashboard for patient risk visualization and trend analysis for pilot implementation at the University of British Columbia Hospital.

The dashboard started as a PyQt5 desktop prototype. Following the clinical team's review, it was rebuilt as a web application with four tabs tracking Patient Profile, Lab Data, Pre-Transplant Risk, and Post-Transplant Pipeline for easy interpretability for physicians. All data stays local with no external server calls, ensuring FIPPA compliance.

## What we found

**Static and longitudinal data were both necessary.** The C-index increased from 0.65 with static features, to 0.7 at the six-month mark once dynamic features are added, to 0.783 averaged over 3-fold cross-validation with full dynamic modelling. Patients were also separated into low, medium and high risk groups at p < 0.0001.

Stage 1 sits below the 0.70 C-index threshold at 0.65, which is expected given how little clinical data is available prior to a transplant. It is a baseline that later pipeline stages refine, not a standalone clinical tool.

**The biology held up.** HLA-DQ mismatch came out at a hazard ratio of 2.44, donor diabetes at 2.20, and mean eGFR at p = 0.002, with eGFR slope the strongest dynamic predictor in the time-varying model alongside the Stage 2 risk score. These match the literature: HLA-DQ mismatching has been associated with higher graft loss in cohorts of over 93,000 recipients, and eGFR trajectory predicts long-term outcomes better than any single lab value.

**We identified a delayed-onset risk group.** The medium-risk group holds steady and then drops sharply at around 9 years. Baseline covariates do not catch it, which is the argument for continuous monitoring and for the staged architecture. What drives the late decline in graft success is still an open question, with the lab planning future investigations.

Our system was presented to the BC Transplant lab and invited guest nephrologists at the end of the 8-month project. BC Transplant is planning pilot testing at University of British Columbia Hospital to help physicians monitor their patients, and the lab is looking at publishing the findings.

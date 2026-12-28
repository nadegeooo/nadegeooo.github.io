---
title: "Transplant patient trajectory modeling"
date: 2025-09-01
role: "Capstone · BC Transplant"
place: "Vancouver, Canada"
dates: "Sept 2025 – May 2026"
filters: ["AI & ML"]
excerpt: "Capstone with BC Transplant: predicting patient kidney graft outcomes using survival and Bayesian joint models."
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
  - src: /images/projects/transplant-trajectories/handover-group.jpg
    caption: "Final presentation to the BC Provincial Transplant Immunology Laboratory and invited guests."
---

**Keywords:** survival analysis, Cox models, linear mixed-effects models, Bayesian joint models (JMbayes2), decision trees, eGFR, kidney transplant, R

## The question

About 5,000 transplant recipients in BC need ongoing monitoring, and over 4,000 more are on the waitlist. There are 8 specialized transplant nephrologists in the province to manage all of them.

Clinicians need two things. A pre-transplant risk assessment of a donor-recipient pair, and a post-transplant monitoring system that keeps refining its prediction as new clinical data comes in. The tools that already exist (iBox, DISPO, UK-DTOP) are either static, exclude key immunological variables, or only cover one side of the transplant.

So: can a model trained on BC Transplant's own records do both, and stay interpretable enough for a clinician to act on it?

## What I did

Developed a predictive trajectory model for British Columbia (BC) Transplant to predict transplant outcomes, informing graft failure risk stratification and resource allocation for 300+ annual transplant patients in BC.

Designed a five-stage prediction pipeline spanning pre-operative risk assessment (Cox), post-transplant eGFR trajectory modeling (spline + LME), baseline and time-varying Cox survival models, and a Bayesian Joint Model (JMbayes2) for dynamic graft failure monitoring.

Built a clinician-facing dashboard for patient risk visualization and trend analysis for pilot implementation at the University of British Columbia Hospital.

The data came from the BC Transplant PROMIS database, roughly 6,000 patients and 20+ years of records, which left about 2,700 after cohort selection. Four model families were evaluated. Deep learning was rejected: the dataset is too small and the output is not interpretable. XGBoost classified well in the alpha prototype (AUC 0.93) but its precision on graft failure cases was 0.44 and it cannot update dynamically, so it was not carried forward. The Bayesian Joint Model ties risk to the current latent eGFR value rather than to trajectory-derived features, which rules out engineered features like 6-month lookback variability. Cox proportional hazards won on interpretability through hazard ratios, on handling time-varying covariates, and on precedent in the transplant literature.

The five stages follow the patient's clinical timeline rather than forcing one model to do everything. Stage 1 is a static Cox model on donor and recipient characteristics, because that is all there is before surgery. Stage 2 is a mixed-effects spline with knots at 1 and 3 months, because eGFR fluctuates dramatically while the graft recovers and a linear model would miss it. Stage 3 is a baseline Cox model at six months, combining the static features with eGFR trajectory statistics, biopsy events and tacrolimus variability. Stage 4 is a linear mixed-effects model for the gradual patient-specific decline after six months, corrected for survivorship bias. Stage 5 is a time-varying Cox model with a rolling 6-month lookback window, for continuous monitoring. Each stage passes its risk score to the next.

One decision mattered more than the rest: eGFR peeking. Declining eGFR is what clinically defines graft failure, so using near-term eGFR to predict it is data leakage. Values within 30 days of a failure event were excluded, and the Stage 4 model forecasts eGFR instead of using the observed values directly.

The dashboard started as a PyQt5 desktop prototype. The clinical team's review of it found no visual hierarchy, no eGFR trajectory visualization, and no way to triage patients quickly, so it was rebuilt as a web application (FastAPI backend, Chart.js frontend) with four tabs: Patient Profile, Lab Data, Pre-Transplant Risk, Post-Transplant Pipeline. All data stays local with no external server calls, which an architecture audit confirmed for FIPPA compliance.

## What I found

**Static and longitudinal data are both necessary, and neither is sufficient.** The C-index goes from 0.65 with static features only, to 0.7 at the six-month mark once dynamic features are added, to 0.783 averaged over 3-fold cross-validation with full dynamic modelling. Patients separate into low, medium and high risk groups at p < 0.0001.

Stage 1 sits below the 0.70 threshold at 0.65. That is expected given how little is known before a transplant. It is a baseline that later stages refine, not a standalone clinical tool.

**The biology held up.** HLA-DQ mismatch came out at a hazard ratio of 2.44, donor diabetes at 2.20, with eGFR slope at p < 0.001 and mean eGFR at p = 0.002. These match the literature: HLA-DQ mismatching has been associated with higher graft loss in cohorts of over 93,000 recipients, and eGFR trajectory predicts long-term outcomes better than any single lab value.

**There is a delayed-onset risk group.** Some patients look low-risk for 8 to 9 years and then fail quickly. Baseline covariates do not catch them, which is the argument for continuous monitoring and for the staged architecture. What drives that late decline is still an open question, and the lab is putting someone on it.

The system was presented to the lab and invited guests at the end of the project. It is now being discussed for pilot testing at UBC Hospital, and the lab is looking at publishing the findings.


<!--
Starting notes from your CV (not shown on the site):
- Developed a predictive trajectory model for British Columbia (BC) Transplant to predict transplant outcomes, informing graft failure risk stratification and resource allocation for 300+ annual transplant patients in BC.
- Designed a five-stage prediction pipeline spanning pre-operative risk assessment (Cox), post-transplant eGFR trajectory modeling (spline + LME), baseline and time-varying Cox survival models, and a Bayesian Joint Model (JMbayes2) for dynamic graft failure monitoring.
- Built a clinician-facing dashboard for patient risk visualization and trend analysis for pilot implementation at the University of British Columbia Hospital.
-->

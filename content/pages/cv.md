---
title: "CV"
---
Education
======

<div class="cv-entry">
  <div class="cv-entry__head">
    <span class="cv-entry__title">
      <img class="cv-entry__logo" src="/images/logos/paris-cite.png" alt="">
      <img class="cv-entry__logo" src="/images/logos/sorbonne.png" alt="">
      M2 Cognitive Sciences - Université Paris Cité and Sorbonne Université
    </span>
    <span class="cv-entry__dates">Sept 2026 - Exp. Jun 2027</span>
  </div>
  <p>Computational Neuroscience and Artificial Intelligence (CNIA) track.</p>
  <p>Thesis: Master's thesis at the <a href="https://irba.sante.defense.gouv.fr/">Institut de Recherche Biomédicale des Armées (IRBA)</a>.</p>
  <p>Supervisors: Dr. Charles Verdonk and Dr. Michael Quiquempoix.</p>
</div>

<div class="cv-entry">
  <div class="cv-entry__head">
    <span class="cv-entry__title">
      <img class="cv-entry__logo" src="/images/logos/ubc.png" alt="">
      BASc in Biomedical Engineering - University of British Columbia
    </span>
    <span class="cv-entry__dates">Sept 2021 - May 2026</span>
  </div>
  <p>Bachelor of Applied Science in Biomedical Engineering with Distinction, specialized in Cellular and Molecular Bioengineering.</p>
  <p>GPA: 81.0% · Dean's List 2024–25.</p>
</div>

Research Experience
======

**Research Intern, Master's (M2) Thesis** · *Nov 2026 – Present*  
[Institut de Recherche Biomédicale des Armées (IRBA)](https://irba.sante.defense.gouv.fr/) · Brétigny-sur-Orge, France
* Investigating whether heartbeat-evoked potentials (HEPs), an EEG marker of cardiac interoception, distinguish neurofeedback learners from non-learners in a double-blind, sham-controlled EEG neurofeedback study (N = 101).
* Developing an HEP processing pipeline in Python: EEG artifact correction, ECG R-peak detection, R-peak-locked epoching, and cardiac field artifact control, with surrogate-heartbeat quality control.

<p class="cv-project-link"><a href="/portfolio/2026-11-01-hep-neurofeedback/">→ Project page</a></p>

**Computational Neuroscience Research Intern** · *Jun 2026 – Aug 2026*  
[McKeown Lab, UBC](https://mckeownlab.ca/) · Vancouver, Canada
* Implemented a Koopman operator-based variational autoencoder with a Transformer encoder ([BRICK](https://pmc.ncbi.nlm.nih.gov/articles/PMC12628071/)) from its published formulation, to model rs-fMRI dynamics in 19 Parkinson's disease patients receiving Low-Intensity Focused Ultrasound (LIFUS) at two targets (VIM, zona incerta).
* Quantified the model's latent control mechanism through targeted signal perturbation and variance decomposition, then validated the model's learned connectivity structure against independent neuroanatomical literature.
* Benchmarked model output against a Vector Autoregression (VAR) baseline using paired t-tests with Benjamini-Hochberg FDR correction, demonstrating ~1.8x larger effect sizes than the VAR baseline.
* Identified an order-dependent priming effect in brain network dynamics, where the first LIFUS treatment altered the brain's response to a subsequent treatment. Distinct neural signatures for each stimulation target were consistent with leading theoretical models of Parkinsonian tremor.

<p class="cv-project-link"><a href="/portfolio/2026-06-01-lifus-brain-dynamics/">→ Project page</a></p>

**Neuroscience Data Analyst** · *Jun 2025 – Aug 2025*  
[Biotrial Neuroscience](https://www.biotrial.com/solutions-services/corelab/) · Rennes, France
* Analyzed EEG functional connectivity across three neuropsychiatric clinical datasets (MDD, Alzheimer's disease, schizophrenia), identifying region-specific disruptions relevant to disease classification and early pharmacological effect.
* Evaluated trade-offs between high-density (56-ch) and clinical-grade (28-ch) EEG systems. Determined that lower electrode count inflated connectivity values but preserved temporal trends, informing future study design.
* Optimized EEG processing pipeline, reducing runtime from 3+ hours to 30 minutes and eliminating RAM crashes.
* Conducted mathematical review of functional connectivity metrics (coherence, PLI, wPLI, PLV) to evaluate vulnerability to volume conduction, lag sensitivity, and statistical reliability; findings informed selection of optimal metrics for streamlined analysis pipeline.

<p class="cv-project-link"><a href="/portfolio/2025-06-01-eeg-connectivity/">→ Project page</a></p>

**Microfluidics Research Intern** · *May 2023 – Sept 2024*  
[Laboratory of Microtechnologies for Quantitative Biomedicine (µQB)](https://www.micro-qb.org/) · Vancouver, Canada
* Optimized biochemical lysis solution for microfluidic probe (chemical composition, time-of-lysis, end concentration, mass spectrometry compatibility) to enable spatial proteomic analysis of adherent cell subpopulations.
* Developed Python pipeline for cell delamination quantification from time-lapse videos (OpenCV + Ruptures change-point detection), enabling high-throughput screening of adhesion factors.
* Investigated cadherin-mediated pancreatic, breast, and prostate cancer cell adhesion strength via substrate coatings (collagen, fibronectin, serum) in TGF-beta signalling and epithelial-to-mesenchymal (EMT) pathways.
* Presented research at the UBC SBME Symposium and delivered flash presentation to 100+ attendees at CBR/LSI Research Day. Fielded technical questions from researchers and faculty on design rationale and future applications.

<p class="cv-project-link"><a href="/portfolio/2023-05-01-cell-2-spec/">→ Project page</a></p>

**Laboratory Technician** · *May 2021 – Sept 2021, Apr 2022 – Sept 2022*  
[BC NeuroImmunology Lab](https://bcneuro.ca/) · Vancouver, Canada
* Conducted cell culture and molecular assays, including HEK 293T transfection with neuron antibody receptor DNA, ELISA, and Western blot, for Cell Based Assay diagnosis through fluorescence image microscopy.

Publications and Manuscripts
======

* **Oger N.**\*, Ling Q.\*, …, McKeown M.J. Gain dynamics in the pallidum, zona incerta and sensorimotor cortex track tremor improvement after thalamic and incertal ultrasound stimulation in Parkinson's disease. *Manuscript in preparation* (\*co-first authors)

Technical Projects
======

**Kidney Transplant Trajectory Modelling** · Capstone Project (BMEG 457) · *Sept 2025 – May 2026*
* Developed a predictive trajectory model for British Columbia (BC) Transplant to predict transplant outcomes, informing graft failure risk stratification and resource allocation for 300+ annual transplant patients in BC.
* Designed a five-stage prediction pipeline spanning pre-operative risk assessment (Cox), post-transplant eGFR trajectory modelling (spline + LME), baseline and time-varying Cox survival models with a rolling 6-month lookback window for continuous graft failure monitoring.
* Built a clinician-facing dashboard for patient risk visualization and trend analysis for pilot implementation at the University of British Columbia Hospital.

<p class="cv-project-link"><a href="/portfolio/2025-09-01-transplant-trajectories/">→ Project page</a></p>

**Ski Tech Startup** · New Venture Design (APSC 486) · *Sept 2025 – May 2026*
* Co-founded early stage ski-tech startup with a cross-disciplinary team, developing a wearable IMU-based performance tracking device for recreational and competitive freestyle skiers.
* Developed Python data-processing pipeline including ESKF filter for orientation estimation and quaternion-based motion tracking, and feature extraction using a 1D CNN with logistic regression classifier for ski trick recognition.
* Conducted end-to-end market analysis (B2C market sizing, customer validation interviews, decision-network mapping, competitor benchmarking, revenue and pricing evaluation, technical feasibility review, patent landscape search) and represented SKADI at pitch competitions, refining the investor-facing narrative and product positioning on investor feedback.

<p class="cv-project-link"><a href="/portfolio/2025-09-02-skadi/">→ Project page</a></p>

Leadership
======

**Project Manager** · UBC BEST Biochemical Innovations Team (BIT) · Vancouver, Canada · *Sept 2024 – Apr 2026*
* Collaborated with a multidisciplinary team to investigate the effects of quercetin on insulin secretion in pancreatic islets, conducting islet picking, quercetin treatments and ELISAs on patient samples, and refining the standard operating procedures.
* Mentored 7 junior team members on lab protocols and experimental design. Conducted resume, cover letter and poster design and presentation workshops to prepare cohort for internships and research conferences.

<p class="cv-project-link"><a href="/portfolio/2024-09-01-quercetin-islets/">→ Project page</a></p>

Technical Skills
======

* **Laboratory Skills:** Mammalian cell culture, PCR, DNA transfection, molecular cloning (Gibson, Golden Gate, restriction-based), ELISA, Western blot, SDS-PAGE, RIPA, fluorescence microscopy, ImageJ, microfluidic probe, mass spectrometry, Benchling, NIH BLAST
* **Neural Data:** EEG/ECG (MNE-Python, BESA), rs-fMRI, ICA, functional connectivity (coherence, PLI, wPLI), event-related potentials
* **Programming & ML:** Python (PyTorch, TensorFlow, scikit-learn, SciPy, OpenCV), R, MATLAB, Git, deep learning (Transformers (self-attention), variational autoencoders, RNNs/LSTMs, CNNs, Koopman operator models of neural dynamics)
* **Statistics:** Resampling and nonparametric inference (cluster-based permutation, permutation, bootstrap), multiple-comparison control (FDR, post-hoc contrasts), linear mixed-effects and survival models (Cox, Bayesian joint models), multiple and logistic regression, two-way ANOVA, power analysis, vector autoregression
* **Certifications:** WHMIS, Biosafety, Chemical Safety, Radiation Safety, TCPS2 Ethics, CITI
* **Languages:** English (native), French (native), Spanish (intermediate), Arabic (beginner)

Awards, Grants and Scholarships
======

* **UBC Faculty of Medicine Summer Student Research Program**, 2026
* **CBR/LSI Summer Studentship**, Centre for Blood Research / Life Sciences Institute, UBC, 2024
* **Fonds Hélène-et-Léon-Lavoie**, Fondation Franco-Albertaine (healthcare studies), 2024
* **BioTalent Canada Student Work Placement Program**, 2023–24

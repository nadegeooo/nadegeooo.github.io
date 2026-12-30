---
title: "Genetic devices for targeted protein expression"
date: 2024-08-01
role: "Synthetic Biology Intensive (BMEG 426) · UBC"
place: "Vancouver, Canada"
dates: "Aug 2024"
filters: ["Molecular & cellular"]
excerpt: "Developed three genetic devices through Gibson and Golden Gate assembly for the expression of localized fluorescent proteins in HCT-116 cells."
keywords: "synthetic biology, molecular cloning, PCR, Gibson Assembly, Golden Gate Assembly, fluorescent proteins, subcellular localization, Benchling"
# Photo slideshow: shown in this order, each with its caption.
gallery:
  - src: /images/projects/plasmid-design/level0-map.png
    caption: "The Level 0 plasmid design in Benchling: the human SMAD4 coding sequence joined to a spectinomycin backbone by Gibson assembly, with BsaI sites just outside the gene so the part is MoClo compatible."
  - src: /images/projects/plasmid-design/backbone-map.png
    caption: "The pJCS_1 backbone. Primers with 15 bp overhangs amplified the region carrying the spectinomycin resistance gene and the ColE1 origin."
  - src: /images/projects/plasmid-design/simulated-digest.png
    caption: "Simulated restriction digest in Benchling, used to predict the band sizes each construct should give on a gel."
  - src: /images/projects/plasmid-design/gel-annotated.jpg
    caption: "Gel electrophoresis of the three devices, with the expected bands circled."
  - src: /images/projects/plasmid-design/gel-sybrsafe.jpg
    caption: "The same gel after SYBR Safe incubation."
  - src: /images/projects/plasmid-design/spectrophotometry.jpg
    caption: "Spectrophotometry quality control. A260/A280 around 1.9 meant about twice as much DNA as protein or contaminants, and gave the DNA concentration for transfection."
  - src: /images/projects/plasmid-design/cells-tagbfp.jpg
    caption: "HCT-116 cells transfected with 600 ng of device A, hEF1α + TagBFP + Tubulin."
  - src: /images/projects/plasmid-design/cells-neongreen.jpg
    caption: "600 ng of device B, MNDU3 + NeonGreen + NLS. The brightest and most consistent of the three."
  - src: /images/projects/plasmid-design/cells-mkate2.jpg
    caption: "600 ng of device C, MNDU3 + mKate2 + ERT. No fluorescence, not even in the positive control."
  - src: /images/projects/plasmid-design/cells-negative.jpg
    caption: "The negative control, which showed no fluorescence as expected."
---

**Keywords:** synthetic biology, molecular cloning, PCR, Gibson Assembly, Golden Gate Assembly, fluorescent proteins, subcellular localization, Benchling

## The question

Synthetic biology is a multidisciplinary field which treats DNA, RNA, and proteins as programmable building blocks in order to design new biological parts, devices, or systems, or to redesign existing organisms for useful purposes. Within this two-week intensive synthetic biology course, our goal was to create a catalog of genetic devices expressing fluorescent proteins in different subcellular regions of mammalian cells, for cell "painting". This enables better visualization and analysis of cellular functions, and helps create a library that can be used in the future by other synthetic biologists or genetic engineers.

Specifically, we wanted to study how different subcellular localization signals and promoters affect the expression and localization of fluorescent proteins in HCT-116 cells (colonic carcinoma), and to study the impact of different transfection concentrations of DNA.

Each device was designed to send its fluorescent protein to a different compartment: TagBFP to the microtubules through a tubulin tag, NeonGreen to the nucleus through a nuclear localization signal, and mKate2 to the cytoplasm through an estrogen receptor truncation (ERT) tag.

## What I did

The first step was to design a genetic device of our own choosing, and Smad4 was selected. The design had to be MoClo compatible, with no BsaI cut site inside the gene and BsaI sites flanking it; assembled by Gibson, with 15 bp overhangs between insert and backbone; and primers at a melting temperature near 60 °C. A human Smad4 plasmid was sourced from Addgene, its coding sequence confirmed against UniProt and NCBI BLAST, and Benchling was used to lay out the construct, simulate the assembly and run a virtual digest.

Following this, lab work was performed as a team to construct three pre-selected devices: hEF1α + TagBFP + Tubulin, MNDU3 + NeonGreen + NLS, and MNDU3 + mKate2 + ERT. These started as Level 0 plasmids, each joining a fluorescent protein to its localization tag: PCR with Gibson-compatible primers, quality control by gel electrophoresis, gel extraction, then a Gibson reaction with a DpnI digest. Each Level 0 plasmid was transformed into bacteria through heat-shock, expanded, mini-prepped and checked again on a gel. Golden Gate assembly then combined backbone, insulator, promoter, 5′ UTR, 3′ UTR, terminator and gene into the Level 1 devices.

After another round of transformation, expansion and mini-prep, quality control was run by spectrophotometry and gel electrophoresis. HCT-116 cells were then transfected with three positive controls, one negative control and three test cases, at different amounts and at ratios of 1:1:1, 4:1:1 and 1:4:1.

## What I found

Plasmid construction and transfection were successful for devices A and B, and unsuccessful for C, likely caused by an issue with the plasmid. The negative control worked and showed no fluorescence. MNDU3 + NeonGreen + NLS showed consistent brightness throughout, and its brightness depended on the concentration of plasmid DNA. hEF1α + TagBFP + Tubulin showed brightness at 600 ng, but very little at 200 ng or 100 ng, which suggests a DNA concentration dependent relationship. MNDU3 + mKate2 + ERT did not show any fluorescence.

The next steps we proposed were to fine-tune the promoter elements to further enhance expression levels, to remake plasmid C and find out whether the failure was a one-time issue or something incompatible in the process, and to use hEF1α as the promoter in all cases, since it seemed to work best.

<!--
Starting notes from your CV (not shown on the site):
- Engineered fluorescent protein plasmids to study subcellular localization in HCT-116 mammalian cells.
- Executed molecular cloning workflow (PCR amplification, Gibson Assembly, Golden Gate Assembly) and performed wetlab validation through gel electrophoresis and spectrophotometry.
- Utilized NIH BLAST and Benchling tools to select a target gene and design an optimized plasmid cloning strategy, including construct layout and restriction site selection.
-->

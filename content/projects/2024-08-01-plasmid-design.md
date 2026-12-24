---
title: "Genetic devices for targeted protein expression"
date: 2024-08-01
role: "Synthetic Biology Intensive (BMEG 426) · UBC"
place: "Vancouver, Canada"
dates: "Aug 2024"
filters: ["Molecular & cellular"]
excerpt: "Building a small library of plasmids that send fluorescent proteins to chosen compartments of mammalian cells."
keywords: "molecular cloning, PCR, Gibson Assembly, Golden Gate Assembly, MoClo, fluorescent proteins, subcellular localization, HCT-116, Benchling"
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

**Keywords:** molecular cloning, PCR, Gibson Assembly, Golden Gate Assembly, MoClo, fluorescent proteins, subcellular localization, HCT-116, Benchling

## The question

Synthetic biology combines principles of biology, engineering and computer science, and treats cells as programmable units of life, similar to computers, to solve problems relevant to medicine. Our goal was to create a catalog of genetic devices expressing fluorescent proteins in different subcellular regions of mammalian cells, for cell "painting". This would enable better visualization and analysis of cellular functions, and help create a library that can be used in the future by other synthetic biologists or genetic engineers.

Specifically, we wanted to study how different subcellular localization signals and promoters affect the expression and localization of fluorescent proteins in HCT-116 cells (colonic carcinoma), and to study the impact of different transfection concentrations of DNA.

We expected blue fluorescence in the cytoplasm, bound to the microtubules which are made up of tubulin; NeonGreen mainly in the nuclei of cells, because of the nuclear localization signal; and mKate2 in the cytoplasmic membrane, since estrogen receptor truncation (ERT) tags are meant to localize in the cytoplasm.

## What I did

The course started with a design exercise. I chose Smad4, an intracellular protein that acts both as a transcription factor and as a signal transducer in the TGF-β pathway, and whose role in epithelial-to-mesenchymal transition is still contradictory in the literature. I found a human Smad4 plasmid on Addgene, imported it into Benchling, located the coding sequence by translating it and comparing it with the UniProt entry, and confirmed it with a 100% match on NCBI BLAST. I checked that no BsaI cut site fell inside the gene, designed primers out to a melting temperature of about 60 °C, and added 15 bp overhangs to the backbone primers so the two PCR products would merge during Gibson assembly. The simulated assembly gave a 3913 bp plasmid with the gene flanked by BsaI sites, making it compatible with the MoClo system, and a virtual digest confirmed the two expected bands.

The lab work that followed was done as a team, building three real devices. Each started as a Level 0 plasmid: PCR of the fluorescent protein and the localization tag with Gibson-compatible primers, quality control by gel electrophoresis, gel extraction, and a Gibson reaction with a DpnI digest to combine the fluorescent protein with its localization tag. Each Level 0 plasmid was transformed into bacteria, expanded, mini-prepped and checked again on a gel. Golden Gate assembly then combined backbone, insulator, promoter, 5′ UTR, 3′ UTR, terminator and gene into the Level 1 devices: hEF1α + TagBFP + Tubulin, MNDU3 + NeonGreen + NLS, and MNDU3 + mKate2 + ERT.

After another round of transformation, expansion and mini-prep, we ran quality control by spectrophotometry and gel electrophoresis, then transfected HCT-116 cells with three positive controls, one negative control and three test cases, at different amounts and at ratios of 1:1:1, 4:1:1 and 1:4:1.

## What I found

Plasmid construction and transfection were successful for devices A and B, and unsuccessful for C, likely an issue with the plasmid. The negative control worked and showed no fluorescence. MNDU3 + NeonGreen + NLS showed consistent brightness throughout, and its brightness depended on the concentration of plasmid DNA. hEF1α + TagBFP + Tubulin showed brightness at 600 ng, but very little at 200 ng or 100 ng, which suggests a DNA concentration dependent relationship. MNDU3 + mKate2 + ERT did not show any fluorescence, not even on the positive control.

## What broke and what I learned

The gels did not always agree with the simulation. The NcoI cut site on MNDU3 + mKate2 + ERT did not show up as the right line, and the ApaLI digest of MNDU3 + NeonGreen + NLS came out looking exactly the same as hEF1α + TagBFP + Tubulin, which may mean the wrong sample was run. Reading a gel against a Benchling prediction, rather than on its own, is what made those problems visible at all.

The next steps we proposed were to fine-tune the promoter elements to further enhance expression levels, to remake plasmid C and find out whether the failure was a one-time issue or something incompatible in the process, and to use hEF1α as the promoter in all cases, since it seemed to work best.

<!--
Starting notes from your CV (not shown on the site):
- Engineered fluorescent protein plasmids to study subcellular localization in HCT-116 mammalian cells.
- Executed molecular cloning workflow (PCR amplification, Gibson Assembly, Golden Gate Assembly) and performed wetlab validation through gel electrophoresis and spectrophotometry.
- Utilized NIH BLAST and Benchling tools to select a target gene and design an optimized plasmid cloning strategy, including construct layout and restriction site selection.
-->

// Paths are relative to Project/index.html. Empty values intentionally remain unavailable.
window.SPIRA_CONFIG = {
  resources: { paper: "https://arxiv.org/pdf/2611.40158", code: "https://github.com/JK-Liu7/SPIRA", arxiv: "https://arxiv.org/abs/2611.40158" },
  images: {
    teaser: { src: "static/images/teaser.png", alt: "SPIRA teaser: source–prefix balance and selective correction retention." },
    motivation: { src: "static/images/motivation.png", alt: "Source and prefix evidence vary by region; similar predictive effects can have different target utility." },
    framework: { src: "static/images/framework.png", alt: "SPIRA framework: shared AR predictor, maximal zero-regret oracle, and correction-aware gate." },
    qualitativeBratsT1: { src: "static/images/qualitative_brats1.png", alt: "Figure 11: BraTS 2024 T1n to T1c and T1c to T1n, three anatomical views and error maps." },
    qualitativeBratsT2: { src: "static/images/qualitative_brats2.png", alt: "Figure 12: BraTS 2024 T2w to T2f and T2f to T1c, three anatomical views and error maps." },
    qualitativeSynthrad: { src: "static/images/qualitative_synthrad.png", alt: "Figure 13: SynthRAD 2025 MRI to CT and CBCT to CT, three anatomical views and error maps." },
    qualitativeAutopet: { src: "static/images/qualitative_autopet.png", alt: "Figure 14: AutoPET CT to PET and PET to CT, three anatomical views and error maps." },
    utilityEffect: { src: "static/images/utility_effect.png", alt: "Figure 5: effect–utility geometry, regret paths, and source-confidence analysis." },
    actionability: { src: "static/images/actionablity.png", alt: "Figure 6: selective-retraction gains, oracle agreement, and actionability." },
    retractionCases: { src: "static/images/qualitative_retraction.png", alt: "Figure 7: retract-dominant and retain-dominant examples." }
  },
  bibtex: `@article{liu2026source,
  title={Source or Prefix? Retaining What Helps the Target in Autoregressive 3D Medical Image Translation},
  author={Liu, Junkai and Du, Anghong and Wang, Xiyuan and Zhang, Le},
  journal={arXiv preprint arXiv:2611.40158},
  year={2026}
}`
};

/* Interactive regions for the user-supplied SPIRA figures.
 * Coordinates are normalized to a 1000 x 1000 viewBox.
 * Rectangles and paths select original image pixels; they are hover geometry,
 * not replacement chart data, inferred measurements, or new experimental results.
 * Readout values come from printed figure labels or the matching main-paper
 * text (SPIRA_ICLR2027_Arxiv_11.28.pdf, pages 8-9).
 * utilityEffect: Figure 5; actionability: Figure 6 (asset spelling: actionablity.png).
 */
window.SPIRA_FIGURE_REGIONS = {
  "utilityEffect": {
    "figure": 5,
    "width": 3932,
    "height": 1257,
    "intro": "Similar predictive effects can favor full retention, partial retraction, or full retraction. Target alignment explains the difference.",
    "shadeRects": [
      [
        51.25,
        125.245,
        236.25,
        590.998
      ],
      [
        361.875,
        125.245,
        279.375,
        700.587
      ],
      [
        705.625,
        125.245,
        279.375,
        700.587
      ]
    ],
    "regions": [
      {
        "id": "utility-share-retain",
        "label": "Full retention · 45.3%",
        "detail": "Marginal subject-balanced share: 45.3%. The oracle retains the entire prefix correction (s* = 0).",
        "kind": "tile",
        "color": "#63a9a3",
        "rect": [
          63.125,
          857.143,
          213.125,
          39.139
        ],
        "hitRects": [
          [
            63.75,
            164.384,
            106.875,
            95.89
          ]
        ]
      },
      {
        "id": "utility-share-partial",
        "label": "Partial retraction · 12.1%",
        "detail": "Marginal subject-balanced share: 12.1%. A useful correction can be partially removed without raising the current target loss (0 < s* < 1).",
        "kind": "tile",
        "color": "#639ccb",
        "rect": [
          63.125,
          902.153,
          213.125,
          37.182
        ],
        "hitRects": [
          [
            181.875,
            360.078,
            101.875,
            80.235
          ]
        ]
      },
      {
        "id": "utility-share-retract",
        "label": "Full retraction · 42.5%",
        "detail": "Marginal subject-balanced share: 42.5%. The oracle can remove the whole correction and return to source-only prediction (s* = 1).",
        "kind": "tile",
        "color": "#9584c2",
        "rect": [
          63.125,
          947.162,
          213.125,
          37.182
        ],
        "hitRects": [
          [
            181.25,
            598.826,
            90.625,
            84.149
          ]
        ]
      },
      {
        "id": "regret-retain",
        "label": "Retain · no safe positive retraction",
        "detail": "This representative token has positive retraction regret for s > 0, so the maximal zero-regret oracle keeps the full correction.",
        "kind": "line",
        "color": "#63a9a3",
        "paths": [
          [
            [
              368.125,
              538.16
            ],
            [
              393.75,
              514.677
            ],
            [
              420.625,
              483.366
            ],
            [
              446.875,
              454.012
            ],
            [
              473.125,
              422.701
            ],
            [
              499.375,
              387.476
            ],
            [
              525.625,
              354.207
            ],
            [
              551.875,
              315.068
            ],
            [
              578.125,
              273.973
            ],
            [
              604.375,
              234.834
            ],
            [
              630.625,
              191.781
            ]
          ]
        ],
        "maskWidth": 18,
        "hitRects": [
          [
            540.0,
            131.115,
            63.75,
            46.967
          ]
        ]
      },
      {
        "id": "regret-partial",
        "label": "Partial retraction · s* differs from s_min",
        "detail": "The curve first lowers loss, then returns to zero regret. The maximal safe s* retains less correction than the minimum-loss choice s_min.",
        "kind": "line",
        "color": "#639ccb",
        "paths": [
          [
            [
              368.125,
              538.16
            ],
            [
              393.75,
              547.945
            ],
            [
              420.625,
              547.945
            ],
            [
              446.875,
              551.859
            ],
            [
              473.125,
              551.859
            ],
            [
              499.375,
              549.902
            ],
            [
              525.625,
              544.031
            ],
            [
              551.875,
              538.16
            ],
            [
              578.125,
              530.333
            ],
            [
              604.375,
              524.462
            ],
            [
              630.625,
              512.72
            ]
          ],
          [
            [
              378.125,
              272.016
            ],
            [
              392.5,
              297.456
            ],
            [
              410.0,
              313.112
            ],
            [
              427.5,
              318.982
            ],
            [
              445.625,
              307.241
            ],
            [
              462.5,
              285.714
            ],
            [
              476.25,
              270.059
            ],
            [
              493.75,
              225.049
            ],
            [
              510.625,
              178.082
            ]
          ]
        ],
        "maskWidth": 15,
        "hitRects": [
          [
            376.875,
            158.513,
            95.625,
            46.967
          ]
        ]
      },
      {
        "id": "regret-retract",
        "label": "Retract · safe through s = 1",
        "detail": "For this representative token, retraction reduces the current target loss along the full path; the oracle therefore chooses s* = 1.",
        "kind": "line",
        "color": "#9584c2",
        "paths": [
          [
            [
              368.125,
              538.16
            ],
            [
              393.75,
              569.472
            ],
            [
              420.625,
              600.783
            ],
            [
              446.875,
              630.137
            ],
            [
              473.125,
              655.577
            ],
            [
              499.375,
              679.061
            ],
            [
              525.625,
              700.587
            ],
            [
              551.875,
              720.157
            ],
            [
              578.125,
              739.726
            ],
            [
              604.375,
              755.382
            ],
            [
              630.625,
              771.037
            ]
          ]
        ],
        "maskWidth": 18,
        "hitRects": [
          [
            523.75,
            772.994,
            91.25,
            48.924
          ]
        ]
      },
      {
        "id": "confidence-retain",
        "label": "Full-retention share · 44.4% to 39.8%",
        "detail": "Across source-confidence deciles after effect balancing, full retention decreases only modestly, from 44.4% to 39.8%.",
        "kind": "line",
        "color": "#63a9a3",
        "paths": [
          [
            [
              719.375,
              262.231
            ],
            [
              747.5,
              262.231
            ],
            [
              775.0,
              270.059
            ],
            [
              802.5,
              273.973
            ],
            [
              830.625,
              281.8
            ],
            [
              858.125,
              285.714
            ],
            [
              886.25,
              293.542
            ],
            [
              913.75,
              295.499
            ],
            [
              941.875,
              309.198
            ],
            [
              969.375,
              318.982
            ]
          ]
        ],
        "maskWidth": 14,
        "hitRects": [
          [
            868.75,
            342.466,
            105.0,
            46.967
          ]
        ]
      },
      {
        "id": "confidence-partial",
        "label": "Partial-retraction share · 11.3% to 13.5%",
        "detail": "Across source-confidence deciles after effect balancing, partial retraction rises from 11.3% to 13.5%.",
        "kind": "line",
        "color": "#639ccb",
        "paths": [
          [
            [
              719.375,
              681.018
            ],
            [
              747.5,
              681.018
            ],
            [
              775.0,
              675.147
            ],
            [
              802.5,
              675.147
            ],
            [
              830.625,
              671.233
            ],
            [
              858.125,
              669.276
            ],
            [
              886.25,
              665.362
            ],
            [
              913.75,
              663.405
            ],
            [
              941.875,
              659.491
            ],
            [
              969.375,
              651.663
            ]
          ]
        ],
        "maskWidth": 18,
        "hitRects": [
          [
            888.125,
            569.472,
            86.25,
            48.924
          ]
        ]
      },
      {
        "id": "confidence-retract",
        "label": "Full-retraction share · 44.3% to 46.7%",
        "detail": "Across source-confidence deciles after effect balancing, full retraction rises from 44.3% to 46.7%.",
        "kind": "line",
        "color": "#9584c2",
        "paths": [
          [
            [
              719.375,
              262.231
            ],
            [
              747.5,
              262.231
            ],
            [
              775.0,
              258.317
            ],
            [
              802.5,
              256.36
            ],
            [
              830.625,
              252.446
            ],
            [
              858.125,
              252.446
            ],
            [
              886.25,
              244.618
            ],
            [
              913.75,
              242.661
            ],
            [
              941.875,
              234.834
            ],
            [
              969.375,
              228.963
            ]
          ]
        ],
        "maskWidth": 14,
        "hitRects": [
          [
            861.25,
            152.642,
            113.125,
            48.924
          ]
        ]
      }
    ]
  },
  "actionability": {
    "figure": 6,
    "width": 5113,
    "height": 1624,
    "intro": "Selective retraction improves free-running generation, better matches the training oracle, and gains more where more correction can be safely removed.",
    "shadeRects": [
      [
        70.0,
        277.559,
        283.75,
        559.055
      ],
      [
        466.875,
        90.551,
        178.125,
        486.22
      ],
      [
        735.0,
        232.283,
        250.0,
        610.236
      ],
      [
        389.375,
        720.472,
        260.625,
        269.685
      ]
    ],
    "regions": [
      {
        "id": "gain-brats-source",
        "label": "BraTS · T1n → T1c · Source-only",
        "detail": "Removing the entire prefix performs worse than Full-prefix AR in this task; selective retention remains important.",
        "kind": "bar",
        "color": "#9cc9d0",
        "rect": [
          83.75,
          592.52,
          12.5,
          171.26
        ]
      },
      {
        "id": "gain-brats-global",
        "label": "BraTS · T1n → T1c · Global scalar",
        "detail": "One global retraction amount improves over Full-prefix AR here, but yields less gain than SPIRA’s adaptive gate.",
        "kind": "bar",
        "color": "#92b8df",
        "rect": [
          96.25,
          527.559,
          12.5,
          66.929
        ]
      },
      {
        "id": "gain-brats-effect",
        "label": "BraTS · T1n → T1c · Effect-only",
        "detail": "An effect-only gate yields less generation gain than SPIRA, showing that predictive effect alone is insufficient.",
        "kind": "bar",
        "color": "#9692cf",
        "rect": [
          108.75,
          509.843,
          12.5,
          84.646
        ]
      },
      {
        "id": "gain-brats-spira",
        "label": "BraTS · T1n → T1c · SPIRA",
        "detail": "MAE is reduced by 6.8% relative to Full-prefix AR; SPIRA recovers 73.9% of the maximal zero-regret oracle gain.",
        "kind": "bar",
        "color": "#8772c7",
        "rect": [
          121.25,
          411.417,
          12.5,
          183.071
        ]
      },
      {
        "id": "gain-brats-oracle",
        "label": "BraTS · T1n → T1c · Maximal zero-regret oracle",
        "detail": "This GT-assisted oracle gives the strongest free-running gain here by removing the largest correction consistent with zero local regret.",
        "kind": "bar",
        "color": "#5c9fd5",
        "rect": [
          133.75,
          352.362,
          12.5,
          242.126
        ]
      },
      {
        "id": "gain-brats-minloss",
        "label": "BraTS · T1n → T1c · Minimum-loss oracle",
        "detail": "This GT-assisted oracle minimizes current-state loss, yet has less free-running gain here than maximal zero-regret retraction.",
        "kind": "bar",
        "color": "#93bada",
        "rect": [
          146.25,
          389.764,
          12.5,
          204.724
        ]
      },
      {
        "id": "gain-synthrad-source",
        "label": "SynthRAD · MRI → CT · Source-only",
        "detail": "Removing the entire prefix performs worse than Full-prefix AR in this task; selective retention remains important.",
        "kind": "bar",
        "color": "#9cc9d0",
        "rect": [
          173.75,
          592.52,
          12.5,
          157.48
        ]
      },
      {
        "id": "gain-synthrad-global",
        "label": "SynthRAD · MRI → CT · Global scalar",
        "detail": "One global retraction amount improves over Full-prefix AR here, but yields less gain than SPIRA’s adaptive gate.",
        "kind": "bar",
        "color": "#92b8df",
        "rect": [
          186.25,
          498.031,
          12.5,
          96.457
        ]
      },
      {
        "id": "gain-synthrad-effect",
        "label": "SynthRAD · MRI → CT · Effect-only",
        "detail": "An effect-only gate yields less generation gain than SPIRA, showing that predictive effect alone is insufficient.",
        "kind": "bar",
        "color": "#9692cf",
        "rect": [
          198.75,
          539.37,
          12.5,
          55.118
        ]
      },
      {
        "id": "gain-synthrad-spira",
        "label": "SynthRAD · MRI → CT · SPIRA",
        "detail": "MAE is reduced by 6.1% relative to Full-prefix AR; SPIRA recovers 72.6% of the maximal zero-regret oracle gain.",
        "kind": "bar",
        "color": "#8772c7",
        "rect": [
          211.25,
          423.228,
          12.5,
          171.26
        ]
      },
      {
        "id": "gain-synthrad-oracle",
        "label": "SynthRAD · MRI → CT · Maximal zero-regret oracle",
        "detail": "This GT-assisted oracle gives the strongest free-running gain here by removing the largest correction consistent with zero local regret.",
        "kind": "bar",
        "color": "#5c9fd5",
        "rect": [
          223.75,
          370.079,
          12.5,
          224.409
        ]
      },
      {
        "id": "gain-synthrad-minloss",
        "label": "SynthRAD · MRI → CT · Minimum-loss oracle",
        "detail": "This GT-assisted oracle minimizes current-state loss, yet has less free-running gain here than maximal zero-regret retraction.",
        "kind": "bar",
        "color": "#93bada",
        "rect": [
          236.25,
          407.48,
          12.5,
          187.008
        ]
      },
      {
        "id": "gain-autopet-source",
        "label": "AutoPET · CT → PET · Source-only",
        "detail": "Removing the entire prefix performs worse than Full-prefix AR in this task; selective retention remains important.",
        "kind": "bar",
        "color": "#9cc9d0",
        "rect": [
          264.375,
          592.52,
          12.5,
          198.819
        ]
      },
      {
        "id": "gain-autopet-global",
        "label": "AutoPET · CT → PET · Global scalar",
        "detail": "One global retraction amount improves over Full-prefix AR here, but yields less gain than SPIRA’s adaptive gate.",
        "kind": "bar",
        "color": "#92b8df",
        "rect": [
          276.875,
          527.559,
          12.5,
          66.929
        ]
      },
      {
        "id": "gain-autopet-effect",
        "label": "AutoPET · CT → PET · Effect-only",
        "detail": "An effect-only gate yields less generation gain than SPIRA, showing that predictive effect alone is insufficient.",
        "kind": "bar",
        "color": "#9692cf",
        "rect": [
          289.375,
          509.843,
          12.5,
          84.646
        ]
      },
      {
        "id": "gain-autopet-spira",
        "label": "AutoPET · CT → PET · SPIRA",
        "detail": "MAE is reduced by 5.7% relative to Full-prefix AR; SPIRA recovers 75.0% of the maximal zero-regret oracle gain.",
        "kind": "bar",
        "color": "#8772c7",
        "rect": [
          301.875,
          433.071,
          12.5,
          161.417
        ]
      },
      {
        "id": "gain-autopet-oracle",
        "label": "AutoPET · CT → PET · Maximal zero-regret oracle",
        "detail": "This GT-assisted oracle gives the strongest free-running gain here by removing the largest correction consistent with zero local regret.",
        "kind": "bar",
        "color": "#5c9fd5",
        "rect": [
          314.375,
          389.764,
          12.5,
          204.724
        ]
      },
      {
        "id": "gain-autopet-minloss",
        "label": "AutoPET · CT → PET · Minimum-loss oracle",
        "detail": "This GT-assisted oracle minimizes current-state loss, yet has less free-running gain here than maximal zero-regret retraction.",
        "kind": "bar",
        "color": "#93bada",
        "rect": [
          326.875,
          415.354,
          12.5,
          179.134
        ]
      },
      {
        "id": "oracle-kl-full",
        "label": "Full-prefix · oracle-distribution KL 0.0311",
        "detail": "Oracle-to-policy KL is 0.0311 nats per factor on identical rollout states; lower is better.",
        "kind": "bar",
        "color": "#86aed8",
        "rect": [
          466.875,
          122.047,
          106.875,
          57.087
        ]
      },
      {
        "id": "oracle-kl-source",
        "label": "Source-only · oracle-distribution KL 0.0423",
        "detail": "Oracle-to-policy KL is 0.0423 nats per factor on identical rollout states; lower is better.",
        "kind": "bar",
        "color": "#9cc9d0",
        "rect": [
          466.875,
          214.567,
          144.375,
          57.087
        ]
      },
      {
        "id": "oracle-kl-global",
        "label": "Global scalar · oracle-distribution KL 0.0210",
        "detail": "Oracle-to-policy KL is 0.0210 nats per factor on identical rollout states; lower is better.",
        "kind": "bar",
        "color": "#92b8df",
        "rect": [
          466.875,
          309.055,
          73.75,
          57.087
        ]
      },
      {
        "id": "oracle-kl-effect",
        "label": "Effect-only · oracle-distribution KL 0.0148",
        "detail": "Oracle-to-policy KL is 0.0148 nats per factor on identical rollout states; lower is better.",
        "kind": "bar",
        "color": "#9692cf",
        "rect": [
          466.875,
          401.575,
          52.5,
          57.087
        ]
      },
      {
        "id": "oracle-kl-spira",
        "label": "SPIRA · oracle-distribution KL 0.0060",
        "detail": "Oracle-to-policy KL is 0.0060 nats per factor on identical rollout states; lower is better.",
        "kind": "bar",
        "color": "#8772c7",
        "rect": [
          466.875,
          494.094,
          21.25,
          57.087
        ]
      },
      {
        "id": "decisions-effect",
        "label": "Effect-only · 3.4% net corrected",
        "detail": "17.8% of valid factor decisions change. Net corrected decisions account for 3.4% of valid factors.",
        "kind": "tile",
        "color": "#9692cf",
        "rect": [
          529.375,
          720.472,
          65.0,
          269.685
        ]
      },
      {
        "id": "decisions-spira",
        "label": "SPIRA · 7.7% net corrected",
        "detail": "21.3% of valid factor decisions change. Net corrected decisions account for 7.7% of valid factors.",
        "kind": "tile",
        "color": "#8772c7",
        "rect": [
          594.375,
          720.472,
          55.625,
          269.685
        ]
      },
      {
        "id": "actionability-oracle",
        "label": "Maximal zero-regret oracle",
        "detail": "The GT-assisted oracle’s generation gain rises with baseline actionability, marking greater room for selective retraction.",
        "kind": "line",
        "color": "#5c9fd5",
        "paths": [
          [
            [
              745.625,
              649.606
            ],
            [
              770.625,
              612.205
            ],
            [
              796.25,
              574.803
            ],
            [
              821.25,
              537.402
            ],
            [
              846.875,
              492.126
            ],
            [
              872.5,
              470.472
            ],
            [
              898.125,
              423.228
            ],
            [
              923.75,
              397.638
            ],
            [
              949.375,
              381.89
            ],
            [
              974.375,
              332.677
            ]
          ]
        ],
        "maskWidth": 20,
        "hitRects": [
          [
            742.5,
            244.094,
            100.625,
            45.276
          ]
        ]
      },
      {
        "id": "actionability-spira",
        "label": "SPIRA · gain rises from 2.81% to 8.97%",
        "detail": "From the lowest to highest actionability decile, SPIRA’s MAE reduction over Full-prefix AR increases from 2.81% to 8.97%.",
        "kind": "line",
        "color": "#8772c7",
        "paths": [
          [
            [
              745.625,
              688.976
            ],
            [
              770.625,
              665.354
            ],
            [
              796.25,
              629.921
            ],
            [
              821.25,
              610.236
            ],
            [
              846.875,
              586.614
            ],
            [
              872.5,
              555.118
            ],
            [
              898.125,
              525.591
            ],
            [
              923.75,
              507.874
            ],
            [
              949.375,
              492.126
            ],
            [
              974.375,
              452.756
            ]
          ]
        ],
        "maskWidth": 19,
        "hitRects": [
          [
            742.5,
            293.307,
            74.375,
            49.213
          ]
        ]
      },
      {
        "id": "actionability-effect",
        "label": "Effect-only · gain rises from 1.51% to 2.77%",
        "detail": "Across the same actionability deciles, effect-only gains increase from 1.51% to 2.77%, less than SPIRA’s increase.",
        "kind": "line",
        "color": "#9692cf",
        "paths": [
          [
            [
              745.625,
              740.157
            ],
            [
              770.625,
              744.094
            ],
            [
              796.25,
              742.126
            ],
            [
              821.25,
              728.346
            ],
            [
              846.875,
              710.63
            ],
            [
              872.5,
              712.598
            ],
            [
              898.125,
              714.567
            ],
            [
              923.75,
              698.819
            ],
            [
              949.375,
              696.85
            ],
            [
              974.375,
              690.945
            ]
          ]
        ],
        "maskWidth": 19,
        "hitRects": [
          [
            742.5,
            344.488,
            111.875,
            49.213
          ]
        ]
      },
      {
        "id": "actionability-extra-gain",
        "label": "Extra gain over effect-only",
        "detail": "SPIRA’s extra gain increases by 1.48 percentage points per SD of actionability; 95% CI [1.36, 1.58].",
        "kind": "tile",
        "color": "#8772c7",
        "rect": [
          727.5,
          94.488,
          242.5,
          131.89
        ]
      }
    ]
  }
};

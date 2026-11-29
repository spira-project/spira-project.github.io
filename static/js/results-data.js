// SPIRA main-paper Tables 1–2 (PDF dated 2026-11-28, pp. 6–7).
// Values only: no standard deviations are reported in these tables.
window.SPIRA_RESULTS = {
  "source": {
    "file": "SPIRA_ICLR2027_Arxiv_11.28.pdf",
    "tables": [
      1,
      2
    ],
    "pages": [
      6,
      7
    ],
    "note": "Values transcribed from the main paper. Standard deviations are not reported in Tables 1 and 2."
  },
  "metrics": [
    {
      "key": "psnr",
      "label": "PSNR",
      "direction": "up",
      "decimals": 2
    },
    {
      "key": "ssim",
      "label": "SSIM",
      "direction": "up",
      "decimals": 3
    },
    {
      "key": "lpips",
      "label": "LPIPS",
      "direction": "down",
      "decimals": 3
    },
    {
      "key": "fid",
      "label": "FID",
      "direction": "down",
      "decimals": 1
    }
  ],
  "methods": [
    {
      "id": "madunet",
      "label": "3D-mADUNet",
      "group": "GAN-based"
    },
    {
      "id": "mmhvae",
      "label": "MMHVAE",
      "group": "GAN-based"
    },
    {
      "id": "m2dn",
      "label": "M2DN",
      "group": "Diffusion-based"
    },
    {
      "id": "selfrdb",
      "label": "selfRDB",
      "group": "Diffusion-based"
    },
    {
      "id": "crsg",
      "label": "CRSG",
      "group": "Diffusion-based"
    },
    {
      "id": "source",
      "label": "Source-only",
      "group": "Matched internal baselines"
    },
    {
      "id": "full",
      "label": "Full-prefix AR",
      "group": "Matched internal baselines"
    },
    {
      "id": "spira",
      "label": "SPIRA",
      "group": "Ours"
    }
  ],
  "datasets": [
    {
      "id": "brats",
      "label": "BraTS 2024",
      "table": 1,
      "tasks": [
        {
          "id": "t1n-t1c",
          "label": "T1n → T1c",
          "rows": [
            {
              "method": "madunet",
              "values": [
                21.3,
                0.68,
                0.162,
                47.6
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                21.66,
                0.691,
                0.157,
                45.2
              ]
            },
            {
              "method": "m2dn",
              "values": [
                21.15,
                0.673,
                0.161,
                47.8
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                22.03,
                0.695,
                0.139,
                44.8
              ]
            },
            {
              "method": "crsg",
              "values": [
                21.85,
                0.691,
                0.148,
                46.1
              ]
            },
            {
              "method": "source",
              "values": [
                21.59,
                0.69,
                0.151,
                46.1
              ]
            },
            {
              "method": "full",
              "values": [
                22.1,
                0.696,
                0.135,
                41.9
              ]
            },
            {
              "method": "spira",
              "values": [
                22.72,
                0.705,
                0.126,
                38.3
              ]
            }
          ],
          "delta": [
            0.69,
            0.01,
            0.013,
            6.5
          ]
        },
        {
          "id": "t1c-t1n",
          "label": "T1c → T1n",
          "rows": [
            {
              "method": "madunet",
              "values": [
                24.68,
                0.822,
                0.096,
                37.0
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                24.23,
                0.819,
                0.097,
                39.2
              ]
            },
            {
              "method": "m2dn",
              "values": [
                24.35,
                0.816,
                0.099,
                40.7
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                25.16,
                0.834,
                0.082,
                34.0
              ]
            },
            {
              "method": "crsg",
              "values": [
                25.31,
                0.834,
                0.085,
                33.6
              ]
            },
            {
              "method": "source",
              "values": [
                24.96,
                0.828,
                0.091,
                34.7
              ]
            },
            {
              "method": "full",
              "values": [
                25.49,
                0.834,
                0.085,
                32.2
              ]
            },
            {
              "method": "spira",
              "values": [
                25.93,
                0.842,
                0.077,
                28.6
              ]
            }
          ],
          "delta": [
            0.62,
            0.008,
            0.005,
            5.0
          ]
        },
        {
          "id": "t2w-t2f",
          "label": "T2w → T2f",
          "rows": [
            {
              "method": "madunet",
              "values": [
                20.84,
                0.646,
                0.177,
                64.3
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                20.67,
                0.643,
                0.182,
                61.9
              ]
            },
            {
              "method": "m2dn",
              "values": [
                20.83,
                0.648,
                0.179,
                62.8
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                21.42,
                0.674,
                0.159,
                46.9
              ]
            },
            {
              "method": "crsg",
              "values": [
                21.19,
                0.67,
                0.166,
                54.8
              ]
            },
            {
              "method": "source",
              "values": [
                21.01,
                0.67,
                0.164,
                57.2
              ]
            },
            {
              "method": "full",
              "values": [
                21.3,
                0.674,
                0.155,
                48.6
              ]
            },
            {
              "method": "spira",
              "values": [
                21.77,
                0.68,
                0.15,
                43.8
              ]
            }
          ],
          "delta": [
            0.35,
            0.006,
            0.009,
            3.1
          ]
        },
        {
          "id": "t2f-t1c",
          "label": "T2f → T1c",
          "rows": [
            {
              "method": "madunet",
              "values": [
                20.71,
                0.653,
                0.178,
                61.0
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                20.9,
                0.662,
                0.17,
                54.6
              ]
            },
            {
              "method": "m2dn",
              "values": [
                20.64,
                0.651,
                0.184,
                59.7
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                21.33,
                0.677,
                0.16,
                47.0
              ]
            },
            {
              "method": "crsg",
              "values": [
                21.02,
                0.669,
                0.171,
                53.9
              ]
            },
            {
              "method": "source",
              "values": [
                21.09,
                0.671,
                0.163,
                49.6
              ]
            },
            {
              "method": "full",
              "values": [
                21.55,
                0.681,
                0.154,
                46.1
              ]
            },
            {
              "method": "spira",
              "values": [
                22.08,
                0.687,
                0.149,
                41.5
              ]
            }
          ],
          "delta": [
            0.75,
            0.01,
            0.011,
            5.5
          ]
        }
      ]
    },
    {
      "id": "synthrad",
      "label": "SynthRAD 2025",
      "table": 2,
      "tasks": [
        {
          "id": "mri-ct",
          "label": "MRI → CT",
          "rows": [
            {
              "method": "madunet",
              "values": [
                20.78,
                0.701,
                0.238,
                95.7
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                20.49,
                0.697,
                0.249,
                101.5
              ]
            },
            {
              "method": "m2dn",
              "values": [
                20.55,
                0.701,
                0.242,
                97.5
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                20.81,
                0.708,
                0.236,
                93.6
              ]
            },
            {
              "method": "crsg",
              "values": [
                20.62,
                0.694,
                0.248,
                97.3
              ]
            },
            {
              "method": "source",
              "values": [
                20.27,
                0.691,
                0.252,
                98.8
              ]
            },
            {
              "method": "full",
              "values": [
                20.73,
                0.705,
                0.232,
                93.2
              ]
            },
            {
              "method": "spira",
              "values": [
                21.29,
                0.714,
                0.225,
                87.3
              ]
            }
          ],
          "delta": [
            0.48,
            0.006,
            0.011,
            6.3
          ]
        },
        {
          "id": "cbct-ct",
          "label": "CBCT → CT",
          "rows": [
            {
              "method": "madunet",
              "values": [
                22.94,
                0.737,
                0.128,
                43.2
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                22.73,
                0.736,
                0.131,
                46.6
              ]
            },
            {
              "method": "m2dn",
              "values": [
                22.66,
                0.734,
                0.133,
                43.3
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                23.19,
                0.74,
                0.127,
                39.2
              ]
            },
            {
              "method": "crsg",
              "values": [
                22.78,
                0.732,
                0.136,
                42.4
              ]
            },
            {
              "method": "source",
              "values": [
                23.02,
                0.739,
                0.129,
                40.5
              ]
            },
            {
              "method": "full",
              "values": [
                23.35,
                0.744,
                0.123,
                37.6
              ]
            },
            {
              "method": "spira",
              "values": [
                23.59,
                0.751,
                0.119,
                35.6
              ]
            }
          ],
          "delta": [
            0.4,
            0.011,
            0.008,
            3.6
          ]
        }
      ]
    },
    {
      "id": "autopet",
      "label": "AutoPET",
      "table": 2,
      "tasks": [
        {
          "id": "ct-pet",
          "label": "CT → PET",
          "rows": [
            {
              "method": "madunet",
              "values": [
                24.73,
                0.902,
                0.13,
                56.0
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                25.57,
                0.914,
                0.106,
                53.1
              ]
            },
            {
              "method": "m2dn",
              "values": [
                25.69,
                0.912,
                0.104,
                52.4
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                26.08,
                0.923,
                0.094,
                51.1
              ]
            },
            {
              "method": "crsg",
              "values": [
                26.85,
                0.937,
                0.08,
                51.7
              ]
            },
            {
              "method": "source",
              "values": [
                27.3,
                0.939,
                0.078,
                49.5
              ]
            },
            {
              "method": "full",
              "values": [
                27.93,
                0.947,
                0.066,
                45.7
              ]
            },
            {
              "method": "spira",
              "values": [
                28.44,
                0.956,
                0.058,
                44.6
              ]
            }
          ],
          "delta": [
            1.59,
            0.019,
            0.022,
            6.5
          ]
        },
        {
          "id": "pet-ct",
          "label": "PET → CT",
          "rows": [
            {
              "method": "madunet",
              "values": [
                23.49,
                0.896,
                0.105,
                91.3
              ]
            },
            {
              "method": "mmhvae",
              "values": [
                23.71,
                0.899,
                0.103,
                89.4
              ]
            },
            {
              "method": "m2dn",
              "values": [
                23.81,
                0.902,
                0.095,
                86.0
              ]
            },
            {
              "method": "selfrdb",
              "values": [
                23.67,
                0.901,
                0.099,
                84.6
              ]
            },
            {
              "method": "crsg",
              "values": [
                23.98,
                0.903,
                0.095,
                78.2
              ]
            },
            {
              "method": "source",
              "values": [
                23.58,
                0.901,
                0.097,
                81.9
              ]
            },
            {
              "method": "full",
              "values": [
                24.15,
                0.905,
                0.093,
                75.7
              ]
            },
            {
              "method": "spira",
              "values": [
                24.76,
                0.912,
                0.086,
                69.5
              ]
            }
          ],
          "delta": [
            0.78,
            0.009,
            0.009,
            8.7
          ]
        }
      ]
    }
  ]
};

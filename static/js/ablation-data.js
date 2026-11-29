// Table 3, SPIRA_ICLR2027_Arxiv_11.28.pdf, page 7.
// These are the two ablation tasks reported in the paper; no standard deviations are reported.
window.SPIRA_ABLATION = {
  source: { file: 'SPIRA_ICLR2027_Arxiv_11.28.pdf', table: 3, page: 7 },
  metrics: [
    { key: 'psnr', label: 'PSNR', direction: 'up', decimals: 2 },
    { key: 'ssim', label: 'SSIM', direction: 'up', decimals: 3 },
    { key: 'lpips', label: 'LPIPS', direction: 'down', decimals: 3 },
    { key: 'fid', label: 'FID', direction: 'down', decimals: 1 }
  ],
  methods: [
    { id: 'standard', label: 'Standard AR', group: 'Reference Model' },
    { id: 'global', label: 'Tuned global scalar s', group: 'Retraction Strategy' },
    { id: 'position', label: 'Position-only gate', group: 'Retraction Strategy' },
    { id: 'effect', label: 'Effect-only gate', group: 'Retraction Strategy' },
    { id: 'direct', label: 'Direct s* regression', group: 'Gate Design' },
    { id: 'spira', label: 'SPIRA', group: 'Gate Design' }
  ],
  datasets: [
    {
      id: 'brats', label: 'BraTS 2024',
      tasks: [{
        id: 't1n-t1c', label: 'T1n → T1c',
        rows: [
          { method: 'standard', values: [22.16, 0.696, 0.137, 42.5] },
          { method: 'global', values: [22.28, 0.699, 0.133, 42.8] },
          { method: 'position', values: [22.45, 0.698, 0.131, 41.0] },
          { method: 'effect', values: [22.31, 0.700, 0.131, 40.3] },
          { method: 'direct', values: [22.60, 0.701, 0.129, 39.9] },
          { method: 'spira', values: [22.72, 0.705, 0.126, 38.3] }
        ]
      }]
    },
    {
      id: 'synthrad', label: 'SynthRAD 2025',
      tasks: [{
        id: 'mri-ct', label: 'MRI → CT',
        rows: [
          { method: 'standard', values: [20.89, 0.705, 0.233, 89.8] },
          { method: 'global', values: [21.02, 0.709, 0.230, 91.6] },
          { method: 'position', values: [21.13, 0.706, 0.228, 89.1] },
          { method: 'effect', values: [20.82, 0.705, 0.230, 90.7] },
          { method: 'direct', values: [21.04, 0.707, 0.230, 89.3] },
          { method: 'spira', values: [21.29, 0.714, 0.225, 87.3] }
        ]
      }]
    }
  ]
};

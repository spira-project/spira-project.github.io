/* Hit geometry for the supplied, unchanged Figure 1 and Figure 2 PNGs.
 * Exported coordinates use the VolumeProbe explorer's 1000 × 1000 viewBox.
 * Rectangles and paths select original pixels; they do not recreate chart data.
 * Numerical readouts are transcribed from Figure 2 and the supplied paper, p. 3.
 */
(() => {
  'use strict';
  const geometry = (width, height) => ({
    rect: (x, y, w, h) => [x / width, y / height, w / width, h / height]
      .map(value => Number((value * 1000).toFixed(3))),
    path: points => points.map(([x, y]) => [
      Number((x / width * 1000).toFixed(3)),
      Number((y / height * 1000).toFixed(3))
    ])
  });
  const teaser = geometry(2337, 839);
  const motivation = geometry(3078, 1814);
  const colors = { green: '#559590', blue: '#6d9fd1', purple: '#7370aa', darkPurple: '#624a82', gray: '#7a849b' };

  window.SPIRA_CONTEXT_FIGURE_REGIONS = {
    teaser: {
      figure: 1,
      width: 2337,
      height: 839,
      intro: 'Source evidence anchors anatomy. Prefix corrections with matched predictive effects can still have different utilities.',
      shadeRects: [],
      regions: [
        {
          id: 'teaser-source', label: 'Source · a fixed anatomical anchor', kind: 'tile', color: colors.blue,
          rect: teaser.rect(34, 247, 294, 301),
          detail: 'The spatially aligned source provides patient-specific anatomy throughout target generation.'
        },
        {
          id: 'teaser-prefix', label: 'Prefix · evolving target-side context', kind: 'tile', color: colors.purple,
          rect: teaser.rect(342, 246, 297, 302),
          detail: 'Previously generated target blocks provide additional context. Their usefulness can differ across target regions.'
        },
        {
          id: 'teaser-source-dominant', label: 'Source-dominant region', kind: 'tile', color: colors.green,
          rect: teaser.rect(958, 193, 140, 171),
          detail: 'This schematic region is already well explained by the source and needs little prefix correction.'
        },
        {
          id: 'teaser-prefix-beneficial', label: 'Prefix-beneficial region', kind: 'tile', color: colors.blue,
          rect: teaser.rect(958, 375, 140, 174),
          detail: 'In this schematic region, target-specific ambiguity remains and prefix context can help.'
        },
        {
          id: 'teaser-helpful-correction', label: 'Matched effect · helpful correction', kind: 'region', color: colors.green,
          rect: teaser.rect(1344, 244, 959, 206),
          detail: 'The upper schematic aligns the prefix-induced change with the true target: error decreases, motivating retention of useful correction.'
        },
        {
          id: 'teaser-harmful-correction', label: 'Matched effect · harmful correction', kind: 'region', color: colors.purple,
          rect: teaser.rect(1344, 478, 959, 204),
          detail: 'The lower schematic has a matched predictive effect but a target-misaligned change: error increases, motivating utility-aware retraction.'
        }
      ]
    },
    motivation: {
      figure: 2,
      width: 3078,
      height: 1814,
      intro: 'BraTS 2024 T1n → T1c, with a ground-truth prefix under teacher forcing: average benefit varies locally, and matched effects do not determine target utility.',
      shadeRects: [motivation.rect(2390, 241, 584, 292)],
      regions: [
        {
          id: 'motivation-without-prefix', label: 'Without prefix · token prediction error', kind: 'region', color: colors.green,
          rect: motivation.rect(223, 297, 141, 300),
          detail: 'The source-only distribution is the reference for assessing what the preceding target prefix adds to blockwise AR prediction.'
        },
        {
          id: 'motivation-with-prefix', label: 'With prefix · lower error on average', kind: 'region', color: colors.green,
          rect: motivation.rect(638, 377, 143, 235),
          detail: 'Using the preceding GT target prefix lowers token prediction error on average. This comparison isolates prefix effects from accumulated generation errors.'
        },
        {
          id: 'motivation-subjects-improved', label: '91.9% of subjects improve', kind: 'region', color: colors.green,
          rect: motivation.rect(51, 650, 371, 96),
          detail: 'Adding the GT target prefix improves 91.9% of held-out subjects in the reported teacher-forced comparison.'
        },
        {
          id: 'motivation-average-reduction', label: '4.9% average error reduction', kind: 'region', color: colors.green,
          rect: motivation.rect(434, 650, 386, 96),
          detail: 'The reported average reduction in blockwise AR token prediction error is 4.9% when the target prefix is added.'
        },
        {
          id: 'motivation-regional-map', label: 'Regional prefix benefit', kind: 'tile', color: colors.blue,
          rect: motivation.rect(1551, 332, 298, 293),
          detail: 'The decoded-image map shows local reconstruction-MAE reduction. Prefix benefit is spatially uneven rather than uniform across anatomy.'
        },
        {
          id: 'motivation-large-benefit', label: 'Region with large added benefit', kind: 'tile', color: colors.purple,
          rect: motivation.rect(1911, 303, 136, 137),
          detail: 'The upper crop highlights a region with a larger local reduction in reconstruction error after adding the target prefix.'
        },
        {
          id: 'motivation-little-benefit', label: 'Region with little added benefit', kind: 'tile', color: colors.blue,
          rect: motivation.rect(1911, 507, 136, 137),
          detail: 'The lower crop illustrates a region with little extra benefit, despite using the same target-prefix mechanism.'
        },
        {
          id: 'motivation-observed-concentration', label: 'Observed · concentrated regional benefit', kind: 'line', color: colors.darkPurple,
          maskWidth: 6,
          paths: [motivation.path([
            [2395, 527], [2398, 515.5], [2410, 494.5], [2430, 464.5], [2450, 439.5],
            [2470, 417.5], [2490, 396.5], [2510, 376.5], [2530, 360.5], [2550, 345],
            [2570, 331.5], [2590, 319], [2610, 307.5], [2630, 297.5], [2650, 287.5],
            [2670, 279.5], [2690, 272], [2710, 266], [2730, 260.5], [2750, 256],
            [2770, 252.5], [2790, 250.5], [2810, 249.5], [2830, 248.5],
            [2850, 249.5], [2870, 248.5], [2890, 248.5], [2910, 249.5],
            [2930, 248.5], [2950, 248.5], [2965, 249.5]
          ])],
          detail: 'The top 20% of regions account for 53.2% of positive error reduction; 18.7% of regions capture half of that reduction.'
        },
        {
          id: 'motivation-uniform-reference', label: 'Uniform-benefit reference', kind: 'line', color: colors.gray,
          maskWidth: 5,
          paths: [motivation.path([[2395, 528], [2967, 248]])],
          detail: 'The dashed diagonal is the uniform-benefit reference. The observed curve rises above it, showing that benefit concentrates in a subset of regions.'
        },
        {
          id: 'motivation-matched-band', label: 'A narrow band of matched prediction changes', kind: 'region', color: colors.blue,
          rect: motivation.rect(269, 944, 67, 168),
          detail: 'Prediction changes are matched within the 45th–55th percentile range of factor-averaged total variation distance, before comparing true-target outcomes.'
        },
        {
          id: 'motivation-worsening-box', label: 'Matched effects · target less likely', kind: 'region', color: colors.purple,
          rect: motivation.rect(1127, 1062, 281, 47),
          detail: 'Negative GT log-likelihood changes remain within the matched-change group: a correction can change the prediction without helping the true target.'
        },
        {
          id: 'motivation-neutral-box', label: 'Matched effects · little target-likelihood change', kind: 'region', color: colors.blue,
          rect: motivation.rect(1413, 1062, 178, 47),
          detail: 'Some matched-effect corrections fall within the neutral range around zero target-likelihood change.'
        },
        {
          id: 'motivation-improving-box', label: 'Matched effects · target more likely', kind: 'region', color: colors.green,
          rect: motivation.rect(1627, 1062, 291, 47),
          detail: 'Positive GT log-likelihood changes coexist with neutral and negative outcomes under similar predictive effects.'
        },
        {
          id: 'motivation-composition-worsening', label: '29.3% · target less likely', kind: 'cell', color: colors.purple,
          rect: motivation.rect(2157, 863, 255, 44),
          detail: 'Among regions with similar prediction changes, 29.3% reduce true-target likelihood. These outcomes occur even with a correct GT prefix.'
        },
        {
          id: 'motivation-composition-neutral', label: '30.7% · little change', kind: 'cell', color: colors.blue,
          rect: motivation.rect(2412, 863, 269, 44),
          detail: '30.7% of the matched-change group have little change in true-target likelihood under the analysis’s neutral range.'
        },
        {
          id: 'motivation-composition-improving', label: '40.0% · target more likely', kind: 'cell', color: colors.green,
          rect: motivation.rect(2681, 863, 349, 44),
          detail: '40.0% of the matched-change group increase true-target likelihood. Similar predictive effects therefore span different utilities.'
        },
        {
          id: 'motivation-within-subject-mixture', label: 'Both outcomes in all 248 eligible subjects', kind: 'region', color: colors.purple,
          rect: motivation.rect(2150, 999, 883, 168),
          detail: 'All 248 eligible subjects contain at least 5% improving and 5% worsening regions in the reported matched-change analysis.'
        },
        {
          id: 'motivation-example-a', label: 'Example A · target less likely', kind: 'region', color: colors.purple,
          rect: motivation.rect(65, 1193, 886, 596),
          detail: 'Prediction change 0.092 lies in the displayed 0.085–0.096 matched band, but GT log-likelihood changes by −0.255.'
        },
        {
          id: 'motivation-example-b', label: 'Example B · little change', kind: 'region', color: colors.blue,
          rect: motivation.rect(1002, 1193, 886, 596),
          detail: 'Prediction change 0.089 lies in the same displayed matched band; GT log-likelihood change is 0.037, categorized as little change.'
        },
        {
          id: 'motivation-example-c', label: 'Example C · target more likely', kind: 'region', color: colors.green,
          rect: motivation.rect(1936, 1193, 886, 596),
          detail: 'Prediction change 0.090 lies in the same displayed matched band, while GT log-likelihood increases by 0.271.'
        }
      ]
    }
  };
})();

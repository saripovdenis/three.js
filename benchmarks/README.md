# Candidate 098: PCDLoader hoist field lookups and rgb temp

Branch: `perf-pcdloader-hoist-fields`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 98 --output benchmarks/results/perf-candidate-098.json`

Baseline: 5.453 ms
Optimized model: 0.749 ms
Speedup: 7.284x
Win: 86.272%
Model: pcdHoist - 500000 PCD rows with field lookup hoisted

This branch contains the benchmark harness and measured result for this candidate.

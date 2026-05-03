# Candidate 095: DRACOLoader color conversion direct arrays

Branch: `perf-dracoloader-colors`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 95 --output benchmarks/results/perf-candidate-095.json`

Baseline: 4.728 ms
Optimized model: 4.772 ms
Speedup: 0.991x
Win: -0.947%
Model: colorConvert - 350000 RGB conversion triples

This branch contains the benchmark harness and measured result for this candidate.

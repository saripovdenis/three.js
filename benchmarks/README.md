# Candidate 096: VRMLLoader color conversion direct arrays

Branch: `perf-vrmlloader-colors`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 96 --output benchmarks/results/perf-candidate-096.json`

Baseline: 4.975 ms
Optimized model: 5.314 ms
Speedup: 0.936x
Win: -6.822%
Model: colorConvert - 350000 RGB conversion triples

This branch contains the benchmark harness and measured result for this candidate.

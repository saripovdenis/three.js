# Candidate 057: SimplifyModifier avoid per-vertex allocations

Branch: `perf-simplifymodifier-noalloc`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 57 --output benchmarks/results/perf-candidate-057.json`

Baseline: 5.902 ms
Optimized model: 1.451 ms
Speedup: 4.066x
Win: 75.408%
Model: modifierAllocations - 1500000 generated entries into push vs pre-sized array

This branch contains the benchmark harness and measured result for this candidate.

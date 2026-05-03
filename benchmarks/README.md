# Candidate 097: PCDLoader preallocate parsed attribute arrays

Branch: `perf-pcdloader-preallocate`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 97 --output benchmarks/results/perf-candidate-097.json`

Baseline: 7.086 ms
Optimized model: 1.456 ms
Speedup: 4.866x
Win: 79.45%
Model: pcdPrealloc - 250000 PCD point attribute appends

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 064: TextureHelper slice UVW direct arrays

Branch: `perf-texturehelper-slice-uvw`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 64 --output benchmarks/results/perf-candidate-064.json`

Baseline: 5.479 ms
Optimized model: 3.211 ms
Speedup: 1.706x
Win: 41.391%
Model: uvToUvw - 600000 index expansions, itemSize 3

This branch contains the benchmark harness and measured result for this candidate.

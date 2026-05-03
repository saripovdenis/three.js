# Candidate 039: BufferGeometryUtils.mergeGeometries preallocated index merge

Branch: `perf-bgu-mergegeometries-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 39 --output benchmarks/results/perf-candidate-039.json`

Baseline: 5.799 ms
Optimized model: 0.84 ms
Speedup: 6.903x
Win: 85.513%
Model: preallocatedIndices - 1500000 generated entries into push vs pre-sized typed array

This branch contains the benchmark harness and measured result for this candidate.

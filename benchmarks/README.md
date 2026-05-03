# Candidate 042: BufferGeometryUtils.mergeVertices pre-sized newIndices

Branch: `perf-bgu-mergevertices-indices`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 42 --output benchmarks/results/perf-candidate-042.json`

Baseline: 6.651 ms
Optimized model: 0.851 ms
Speedup: 7.82x
Win: 87.212%
Model: preallocatedIndices - 1500000 generated entries into push vs pre-sized typed array

This branch contains the benchmark harness and measured result for this candidate.

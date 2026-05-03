# Candidate 026: BatchedMesh index copy direct arrays

Branch: `perf-batchedmesh-index-copy`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 26 --output benchmarks/results/perf-candidate-026.json`

Baseline: 1.167 ms
Optimized model: 0.368 ms
Speedup: 3.174x
Win: 68.489%
Model: indexCopy - 1500000 index copies

This branch contains the benchmark harness and measured result for this candidate.

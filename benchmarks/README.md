# Candidate 027: BatchedMesh.getBoundingBoxAt direct arrays

Branch: `perf-batchedmesh-boundingbox`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 27 --output benchmarks/results/perf-candidate-027.json`

Baseline: 4.885 ms
Optimized model: 3.673 ms
Speedup: 1.33x
Win: 24.804%
Model: indexedBounds - 800000 indexed bounds reads

This branch contains the benchmark harness and measured result for this candidate.

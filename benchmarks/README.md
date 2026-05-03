# Candidate 028: BatchedMesh.getBoundingSphereAt direct arrays

Branch: `perf-batchedmesh-boundingsphere`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 28 --output benchmarks/results/perf-candidate-028.json`

Baseline: 3.33 ms
Optimized model: 2.586 ms
Speedup: 1.288x
Win: 22.345%
Model: indexedSphere - 800000 indexed sphere reads

This branch contains the benchmark harness and measured result for this candidate.

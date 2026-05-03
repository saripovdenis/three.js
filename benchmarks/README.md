# Candidate 030: Mesh.raycast direct index reads

Branch: `perf-mesh-raycast-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 30 --output benchmarks/results/perf-candidate-030.json`

Baseline: 0.588 ms
Optimized model: 0.637 ms
Speedup: 0.924x
Win: -8.268%
Model: raycastIndex - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

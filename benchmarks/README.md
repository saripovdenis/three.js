# Candidate 031: Mesh.raycast grouped direct index reads

Branch: `perf-mesh-raycast-group-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 31 --output benchmarks/results/perf-candidate-031.json`

Baseline: 0.596 ms
Optimized model: 0.661 ms
Speedup: 0.902x
Win: -10.918%
Model: raycastIndexGrouped - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

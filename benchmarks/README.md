# Candidate 029: Mesh.getVertexPosition direct morph reads

Branch: `perf-mesh-getvertexposition`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 29 --output benchmarks/results/perf-candidate-029.json`

Baseline: 7.006 ms
Optimized model: 5.304 ms
Speedup: 1.321x
Win: 24.298%
Model: morphVertex - 120000 vertices x 8 morph targets

This branch contains the benchmark harness and measured result for this candidate.

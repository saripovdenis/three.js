# Candidate 054: MeshSurfaceSampler.sampleFace direct interpolation

Branch: `perf-meshsurfacesampler-sampleface`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 54 --output benchmarks/results/perf-candidate-054.json`

Baseline: 2.378 ms
Optimized model: 2.17 ms
Speedup: 1.096x
Win: 8.764%
Model: sampleFace - 500000 barycentric face samples

This branch contains the benchmark harness and measured result for this candidate.

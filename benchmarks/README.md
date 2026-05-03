# Candidate 053: MeshSurfaceSampler.build direct weighted face scan

Branch: `perf-meshsurfacesampler-build`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 53 --output benchmarks/results/perf-candidate-053.json`

Baseline: 0.576 ms
Optimized model: 0.607 ms
Speedup: 0.95x
Win: -5.309%
Model: surfaceBuild - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

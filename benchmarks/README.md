# Candidate 022: Triangle.getInterpolatedAttribute direct reads

Branch: `perf-triangle-interpolated-attribute`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 22 --output benchmarks/results/perf-candidate-022.json`

Baseline: 1.97 ms
Optimized model: 1.918 ms
Speedup: 1.027x
Win: 2.625%
Model: sampleFace - 500000 barycentric face samples

This branch contains the benchmark harness and measured result for this candidate.

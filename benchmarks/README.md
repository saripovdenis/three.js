# Candidate 081: PLYExporter binary position/normal direct loop

Branch: `perf-plyexporter-binary-vectors`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 81 --output benchmarks/results/perf-candidate-081.json`

Baseline: 1.481 ms
Optimized model: 1.429 ms
Speedup: 1.037x
Win: 3.55%
Model: exportVector - 400000 exporter 3D vector reads

This branch contains the benchmark harness and measured result for this candidate.

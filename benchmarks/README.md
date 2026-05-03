# Candidate 082: PLYExporter binary UV/color direct loop

Branch: `perf-plyexporter-binary-uv-color`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 82 --output benchmarks/results/perf-candidate-082.json`

Baseline: 1.348 ms
Optimized model: 1.32 ms
Speedup: 1.021x
Win: 2.065%
Model: exportUvColor - 400000 exporter 2D vector reads

This branch contains the benchmark harness and measured result for this candidate.

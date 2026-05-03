# Candidate 080: STLExporter writeFace direct position reads

Branch: `perf-stlexporter-writeface`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 80 --output benchmarks/results/perf-candidate-080.json`

Baseline: 0.6 ms
Optimized model: 0.67 ms
Speedup: 0.896x
Win: -11.66%
Model: exportFace - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

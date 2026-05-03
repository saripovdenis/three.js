# Candidate 077: OBJExporter face index direct loop

Branch: `perf-objexporter-face-indices`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 77 --output benchmarks/results/perf-candidate-077.json`

Baseline: 0.613 ms
Optimized model: 0.642 ms
Speedup: 0.954x
Win: -4.802%
Model: exportIndex - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

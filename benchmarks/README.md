# Candidate 079: STLExporter direct index reads

Branch: `perf-stlexporter-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 79 --output benchmarks/results/perf-candidate-079.json`

Baseline: 0.617 ms
Optimized model: 0.636 ms
Speedup: 0.97x
Win: -3.129%
Model: exportIndex - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

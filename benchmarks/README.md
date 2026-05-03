# Candidate 085: PLYExporter ASCII face direct index loop

Branch: `perf-plyexporter-ascii-faces`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 85 --output benchmarks/results/perf-candidate-085.json`

Baseline: 0.63 ms
Optimized model: 0.629 ms
Speedup: 1.001x
Win: 0.073%
Model: exportIndex - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

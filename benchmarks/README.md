# Candidate 083: PLYExporter binary face direct index loop

Branch: `perf-plyexporter-binary-faces`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 83 --output benchmarks/results/perf-candidate-083.json`

Baseline: 0.65 ms
Optimized model: 0.637 ms
Speedup: 1.021x
Win: 2.012%
Model: exportIndex - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

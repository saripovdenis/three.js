# Candidate 084: PLYExporter ASCII vertex direct loop

Branch: `perf-plyexporter-ascii-vectors`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 84 --output benchmarks/results/perf-candidate-084.json`

Baseline: 14.181 ms
Optimized model: 14.315 ms
Speedup: 0.991x
Win: -0.944%
Model: exportAsciiVector - 80000 exporter 3D vector reads plus string tokens

This branch contains the benchmark harness and measured result for this candidate.

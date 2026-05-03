# Candidate 010: BufferGeometry.computeBoundingSphere absolute morph scan

Branch: `perf-buffergeometry-boundingsphere-morph`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 10 --output benchmarks/results/perf-candidate-010.json`

Baseline: 5.9 ms
Optimized model: 3.025 ms
Speedup: 1.95x
Win: 48.723%
Model: morphAbsolute - 120000 vertices x 8 morph targets

This branch contains the benchmark harness and measured result for this candidate.

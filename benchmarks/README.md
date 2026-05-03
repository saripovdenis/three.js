# Candidate 011: BufferGeometry.computeBoundingSphere relative morph scan

Branch: `perf-buffergeometry-boundingsphere-relative-morph`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 11 --output benchmarks/results/perf-candidate-011.json`

Baseline: 6.952 ms
Optimized model: 5.219 ms
Speedup: 1.332x
Win: 24.931%
Model: morphRelative - 120000 vertices x 8 morph targets

This branch contains the benchmark harness and measured result for this candidate.

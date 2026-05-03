# Candidate 009: BufferGeometry.computeBoundingSphere direct base scan

Branch: `perf-buffergeometry-boundingsphere-base`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 9 --output benchmarks/results/perf-candidate-009.json`

Baseline: 2.979 ms
Optimized model: 2.694 ms
Speedup: 1.106x
Win: 9.586%
Model: boundingSphere - 500000 positions x 4 radius scans

This branch contains the benchmark harness and measured result for this candidate.

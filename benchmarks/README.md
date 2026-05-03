# Candidate 059: DecalGeometry direct source geometry reads

Branch: `perf-decalgeometry-direct-reads`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 59 --output benchmarks/results/perf-candidate-059.json`

Baseline: 0.603 ms
Optimized model: 0.644 ms
Speedup: 0.937x
Win: -6.721%
Model: triangleReads - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 069: LineSegmentsGeometry.computeBoundingSphere direct arrays

Branch: `perf-linesegmentsgeometry-boundingsphere`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 69 --output benchmarks/results/perf-candidate-069.json`

Baseline: 3.346 ms
Optimized model: 2.637 ms
Speedup: 1.269x
Win: 21.207%
Model: indexedSphere - 800000 indexed sphere reads

This branch contains the benchmark harness and measured result for this candidate.

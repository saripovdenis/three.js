# Candidate 068: LineSegmentsGeometry.computeBoundingBox direct arrays

Branch: `perf-linesegmentsgeometry-boundingbox`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 68 --output benchmarks/results/perf-candidate-068.json`

Baseline: 5.033 ms
Optimized model: 3.755 ms
Speedup: 1.34x
Win: 25.386%
Model: indexedBounds - 800000 indexed bounds reads

This branch contains the benchmark harness and measured result for this candidate.

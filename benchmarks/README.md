# Candidate 070: LineSegments2.raycast direct instance arrays

Branch: `perf-linesegments2-raycast`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 70 --output benchmarks/results/perf-candidate-070.json`

Baseline: 0.616 ms
Optimized model: 0.638 ms
Speedup: 0.965x
Win: -3.58%
Model: fatLineRaycast - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

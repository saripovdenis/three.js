# Candidate 033: Line.raycast direct index reads

Branch: `perf-line-raycast-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 33 --output benchmarks/results/perf-candidate-033.json`

Baseline: 0.565 ms
Optimized model: 0.627 ms
Speedup: 0.901x
Win: -10.936%
Model: lineRaycast - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

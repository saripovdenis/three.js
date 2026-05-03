# Candidate 036: EdgesGeometry indexed direct position reads

Branch: `perf-edgesgeometry-indexed`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 36 --output benchmarks/results/perf-candidate-036.json`

Baseline: 0.581 ms
Optimized model: 0.66 ms
Speedup: 0.88x
Win: -13.584%
Model: triangleReads - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

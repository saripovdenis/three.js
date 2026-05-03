# Candidate 056: Octree.fromGraphNode direct triangle extraction

Branch: `perf-octree-fromgraphnode`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 56 --output benchmarks/results/perf-candidate-056.json`

Baseline: 0.605 ms
Optimized model: 0.661 ms
Speedup: 0.915x
Win: -9.311%
Model: triangleObjectReuse - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

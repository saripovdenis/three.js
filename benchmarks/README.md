# Candidate 046: BufferGeometryUtils.toCreasedNormals direct position reads

Branch: `perf-bgu-creasednormals-read`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 46 --output benchmarks/results/perf-candidate-046.json`

Baseline: 0.627 ms
Optimized model: 0.679 ms
Speedup: 0.923x
Win: -8.291%
Model: triangleReads - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

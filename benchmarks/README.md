# Candidate 041: BufferGeometryUtils.mergeVertices direct hash reads

Branch: `perf-bgu-mergevertices-hash`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 41 --output benchmarks/results/perf-candidate-041.json`

Baseline: 0.283 ms
Optimized model: 0.293 ms
Speedup: 0.967x
Win: -3.398%
Model: hashReads - 180000 vertex hashes across position/normal/uv

This branch contains the benchmark harness and measured result for this candidate.

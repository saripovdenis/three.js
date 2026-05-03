# Candidate 019: BufferGeometry.toNonIndexed unroll itemSize 3

Branch: `perf-buffergeometry-tononindexed-vec3`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 19 --output benchmarks/results/perf-candidate-019.json`

Baseline: 5.482 ms
Optimized model: 3.112 ms
Speedup: 1.762x
Win: 43.24%
Model: toNonIndexedVec3 - 600000 index expansions, itemSize 3

This branch contains the benchmark harness and measured result for this candidate.

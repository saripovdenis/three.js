# Candidate 048: BufferGeometryUtils.toCreasedNormals direct normal writes

Branch: `perf-bgu-creasednormals-write`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 48 --output benchmarks/results/perf-candidate-048.json`

Baseline: 1.327 ms
Optimized model: 1.35 ms
Speedup: 0.984x
Win: -1.673%
Model: directWrites - 700000 vec3 writes

This branch contains the benchmark harness and measured result for this candidate.

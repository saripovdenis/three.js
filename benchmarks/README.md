# Candidate 014: BufferGeometry.computeTangents direct vertex writes

Branch: `perf-buffergeometry-computetangents-vertex-write`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 14 --output benchmarks/results/perf-candidate-014.json`

Baseline: 1.364 ms
Optimized model: 1.389 ms
Speedup: 0.982x
Win: -1.882%
Model: directWrites - 700000 vec3 writes

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 017: BufferGeometry.computeVertexNormals non-indexed direct arrays

Branch: `perf-buffergeometry-nonindexed-normals`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 17 --output benchmarks/results/perf-candidate-017.json`

Baseline: 1.359 ms
Optimized model: 0.943 ms
Speedup: 1.442x
Win: 30.632%
Model: nonIndexedNormals - 120000 non-indexed normal triangles

This branch contains the benchmark harness and measured result for this candidate.

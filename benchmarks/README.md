# Candidate 016: BufferGeometry.computeVertexNormals indexed direct arrays

Branch: `perf-buffergeometry-indexed-normals`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 16 --output benchmarks/results/perf-candidate-016.json`

Baseline: 1.762 ms
Optimized model: 1.189 ms
Speedup: 1.482x
Win: 32.516%
Model: indexedNormals - 120000 indexed normal triangles

This branch contains the benchmark harness and measured result for this candidate.

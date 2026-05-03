# Candidate 015: BufferGeometry.computeVertexNormals zero fill

Branch: `perf-buffergeometry-normal-fill`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 15 --output benchmarks/results/perf-candidate-015.json`

Baseline: 1.901 ms
Optimized model: 1.114 ms
Speedup: 1.707x
Win: 41.422%
Model: zeroFill - 3000000 float components zeroed

This branch contains the benchmark harness and measured result for this candidate.

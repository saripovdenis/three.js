# Candidate 013: BufferGeometry.computeTangents direct triangle reads

Branch: `perf-buffergeometry-computetangents-triangle-read`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 13 --output benchmarks/results/perf-candidate-013.json`

Baseline: 0.58 ms
Optimized model: 0.65 ms
Speedup: 0.892x
Win: -12.077%
Model: triangleReads - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

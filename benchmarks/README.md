# Candidate 073: WebGPU Wireframe computeLineDistances direct arrays

Branch: `perf-webgpu-wireframe-distances`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 73 --output benchmarks/results/perf-candidate-073.json`

Baseline: 0.987 ms
Optimized model: 0.882 ms
Speedup: 1.118x
Win: 10.588%
Model: lineSegmentDistances - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 071: WebGPU LineSegments2.raycast direct instance arrays

Branch: `perf-webgpu-linesegments2-raycast`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 71 --output benchmarks/results/perf-candidate-071.json`

Baseline: 0.609 ms
Optimized model: 0.674 ms
Speedup: 0.905x
Win: -10.55%
Model: fatLineRaycast - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

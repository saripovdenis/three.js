# Candidate 072: Wireframe addon computeLineDistances direct arrays

Branch: `perf-line-wireframe-distances`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 72 --output benchmarks/results/perf-candidate-072.json`

Baseline: 0.985 ms
Optimized model: 0.849 ms
Speedup: 1.16x
Win: 13.808%
Model: lineSegmentDistances - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

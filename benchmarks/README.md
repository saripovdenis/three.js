# Candidate 034: Points.raycast direct position reads

Branch: `perf-points-raycast-position`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 34 --output benchmarks/results/perf-candidate-034.json`

Baseline: 0.986 ms
Optimized model: 0.882 ms
Speedup: 1.118x
Win: 10.552%
Model: pointsRaycast - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

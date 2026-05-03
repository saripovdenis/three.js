# Candidate 060: RapierPhysics collider extraction direct reads

Branch: `perf-rapierphysics-direct-positions`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 60 --output benchmarks/results/perf-candidate-060.json`

Baseline: 0.973 ms
Optimized model: 0.856 ms
Speedup: 1.137x
Win: 12.078%
Model: directReads - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

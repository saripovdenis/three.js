# Candidate 051: SceneUtils.reduceVertices direct position reads

Branch: `perf-sceneutils-reducevertices`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 51 --output benchmarks/results/perf-candidate-051.json`

Baseline: 0.981 ms
Optimized model: 0.895 ms
Speedup: 1.096x
Win: 8.76%
Model: reduceVertices - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

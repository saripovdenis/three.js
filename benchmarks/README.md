# Candidate 091: GLTFExporter normal-length check direct arrays

Branch: `perf-gltfexporter-normal-check`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 91 --output benchmarks/results/perf-candidate-091.json`

Baseline: 0.991 ms
Optimized model: 0.864 ms
Speedup: 1.148x
Win: 12.865%
Model: normalCheck - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

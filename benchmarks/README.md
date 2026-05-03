# Candidate 087: USDZExporter buildVector3Array direct reads

Branch: `perf-usdzexporter-vector3array`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 87 --output benchmarks/results/perf-candidate-087.json`

Baseline: 22.161 ms
Optimized model: 20.325 ms
Speedup: 1.09x
Win: 8.286%
Model: stringVec3 - 120000 pre-sized vs push string token writes, components 3

This branch contains the benchmark harness and measured result for this candidate.

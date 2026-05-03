# Candidate 088: USDZExporter buildVector2Array direct reads

Branch: `perf-usdzexporter-vector2array`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 88 --output benchmarks/results/perf-candidate-088.json`

Baseline: 19.074 ms
Optimized model: 17.434 ms
Speedup: 1.094x
Win: 8.597%
Model: stringVec2 - 160000 pre-sized vs push string token writes, components 2

This branch contains the benchmark harness and measured result for this candidate.

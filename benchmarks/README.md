# Candidate 086: USDZExporter buildMeshVertexIndices preallocated/direct path

Branch: `perf-usdzexporter-indices`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 86 --output benchmarks/results/perf-candidate-086.json`

Baseline: 2.22 ms
Optimized model: 1.83 ms
Speedup: 1.213x
Win: 17.57%
Model: stringIndices - 160000 pre-sized vs push string token writes, components 1

This branch contains the benchmark harness and measured result for this candidate.

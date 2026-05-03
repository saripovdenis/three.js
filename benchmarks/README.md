# Candidate 078: OBJExporter line/points direct vertex and color reads

Branch: `perf-objexporter-lines-points`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 78 --output benchmarks/results/perf-candidate-078.json`

Baseline: 1.477 ms
Optimized model: 1.435 ms
Speedup: 1.029x
Win: 2.841%
Model: exportVectorColor - 400000 exporter 3D vector reads

This branch contains the benchmark harness and measured result for this candidate.

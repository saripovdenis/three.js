# Candidate 074: OBJExporter mesh vertex direct affine loop

Branch: `perf-objexporter-mesh-vertices`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 74 --output benchmarks/results/perf-candidate-074.json`

Baseline: 1.482 ms
Optimized model: 1.43 ms
Speedup: 1.037x
Win: 3.558%
Model: exportVector - 400000 exporter 3D vector reads

This branch contains the benchmark harness and measured result for this candidate.

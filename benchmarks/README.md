# Candidate 076: OBJExporter UV direct loop

Branch: `perf-objexporter-uvs`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 76 --output benchmarks/results/perf-candidate-076.json`

Baseline: 1.329 ms
Optimized model: 1.32 ms
Speedup: 1.007x
Win: 0.671%
Model: exportUv - 400000 exporter 2D vector reads

This branch contains the benchmark harness and measured result for this candidate.

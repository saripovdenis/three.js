# Candidate 089: GLTFExporter getMinMax direct regular-attribute path

Branch: `perf-gltfexporter-getminmax`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 89 --output benchmarks/results/perf-candidate-089.json`

Baseline: 2.37 ms
Optimized model: 2.689 ms
Speedup: 0.881x
Win: -13.463%
Model: minMax - 800000 itemSize-3 accessor min/max scan

This branch contains the benchmark harness and measured result for this candidate.

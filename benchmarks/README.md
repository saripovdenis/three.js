# Candidate 090: GLTFExporter accessor min/max duplicate path

Branch: `perf-gltfexporter-accessor-minmax`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 90 --output benchmarks/results/perf-candidate-090.json`

Baseline: 2.371 ms
Optimized model: 2.687 ms
Speedup: 0.882x
Win: -13.34%
Model: minMax - 800000 itemSize-3 accessor min/max scan

This branch contains the benchmark harness and measured result for this candidate.

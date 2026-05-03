# Candidate 093: GLTFExporter relative morph attribute direct arrays

Branch: `perf-gltfexporter-relative-morphs`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 93 --output benchmarks/results/perf-candidate-093.json`

Baseline: 6.969 ms
Optimized model: 5.4 ms
Speedup: 1.291x
Win: 22.511%
Model: morphRelative - 120000 vertices x 8 morph targets

This branch contains the benchmark harness and measured result for this candidate.

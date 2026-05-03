# Candidate 092: GLTFExporter createNormalizedNormalAttribute direct loop

Branch: `perf-gltfexporter-normalize-normals`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 92 --output benchmarks/results/perf-candidate-092.json`

Baseline: 1.317 ms
Optimized model: 0.854 ms
Speedup: 1.543x
Win: 35.181%
Model: normalizeNormals - 400000 normal vectors normalized

This branch contains the benchmark harness and measured result for this candidate.

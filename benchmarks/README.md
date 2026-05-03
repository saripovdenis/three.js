# Candidate 065: TextureHelperGPU cube UVW direct arrays

Branch: `perf-texturehelpergpu-cube-uvw`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 65 --output benchmarks/results/perf-candidate-065.json`

Baseline: 1.359 ms
Optimized model: 0.792 ms
Speedup: 1.717x
Win: 41.749%
Model: normalizeNormals - 400000 normal vectors normalized

This branch contains the benchmark harness and measured result for this candidate.

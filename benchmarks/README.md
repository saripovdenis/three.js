# Candidate 066: TextureHelperGPU slice UVW direct arrays

Branch: `perf-texturehelpergpu-slice-uvw`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 66 --output benchmarks/results/perf-candidate-066.json`

Baseline: 5.435 ms
Optimized model: 3.381 ms
Speedup: 1.608x
Win: 37.795%
Model: uvToUvw - 600000 index expansions, itemSize 3

This branch contains the benchmark harness and measured result for this candidate.

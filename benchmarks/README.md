# Candidate 045: BufferGeometryUtils.computeMorphedAttributes direct attr reads

Branch: `perf-bgu-morphedattrs-attribute`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 45 --output benchmarks/results/perf-candidate-045.json`

Baseline: 6.955 ms
Optimized model: 5.377 ms
Speedup: 1.294x
Win: 22.691%
Model: morphVertex - 120000 vertices x 8 morph targets

This branch contains the benchmark harness and measured result for this candidate.

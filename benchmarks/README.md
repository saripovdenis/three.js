# Candidate 018: BufferGeometry.normalizeNormals direct array loop

Branch: `perf-buffergeometry-normalizenormals`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 18 --output benchmarks/results/perf-candidate-018.json`

Baseline: 1.336 ms
Optimized model: 0.677 ms
Speedup: 1.975x
Win: 49.359%
Model: normalizeNormals - 400000 normal vectors normalized

This branch contains the benchmark harness and measured result for this candidate.

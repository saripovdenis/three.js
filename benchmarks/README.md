# Candidate 044: BufferGeometryUtils.computeMorphedAttributes direct index reads

Branch: `perf-bgu-morphedattrs-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 44 --output benchmarks/results/perf-candidate-044.json`

Baseline: 0.618 ms
Optimized model: 0.624 ms
Speedup: 0.99x
Win: -1.024%
Model: indexReads - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

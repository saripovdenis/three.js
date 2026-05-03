# Candidate 058: SimplifyModifier direct index reads

Branch: `perf-simplifymodifier-index`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 58 --output benchmarks/results/perf-candidate-058.json`

Baseline: 0.633 ms
Optimized model: 0.61 ms
Speedup: 1.037x
Win: 3.537%
Model: indexReads - 1200000 exporter index reads

This branch contains the benchmark harness and measured result for this candidate.

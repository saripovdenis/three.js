# Candidate 094: DRACOExporter color attribute direct arrays

Branch: `perf-dracoexporter-colors`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 94 --output benchmarks/results/perf-candidate-094.json`

Baseline: 4.968 ms
Optimized model: 4.855 ms
Speedup: 1.023x
Win: 2.277%
Model: colorConvert - 350000 RGB conversion triples

This branch contains the benchmark harness and measured result for this candidate.

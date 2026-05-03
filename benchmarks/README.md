# Candidate 023: Triangle.setFromAttributeAndIndices direct reads

Branch: `perf-triangle-setfromattribute`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 23 --output benchmarks/results/perf-candidate-023.json`

Baseline: 0.578 ms
Optimized model: 0.642 ms
Speedup: 0.9x
Win: -11.137%
Model: triangleReads - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

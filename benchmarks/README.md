# Candidate 052: UVsDebug direct index and UV reads

Branch: `perf-uvsdebug-direct-reads`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 52 --output benchmarks/results/perf-candidate-052.json`

Baseline: 3.903 ms
Optimized model: 2.569 ms
Speedup: 1.519x
Win: 34.171%
Model: uvIndexReads - 600000 index expansions, itemSize 2

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 040: BufferGeometryUtils.deinterleaveAttribute direct copy

Branch: `perf-bgu-deinterleaveattribute`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 40 --output benchmarks/results/perf-candidate-040.json`

Baseline: 3.31 ms
Optimized model: 0.837 ms
Speedup: 3.953x
Win: 74.703%
Model: stridedCopy - 350000 interleaved items copied stride 8 -> itemSize 3

This branch contains the benchmark harness and measured result for this candidate.

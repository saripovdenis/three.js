# Candidate 020: BufferGeometry.toNonIndexed non-interleaved copy fast path

Branch: `perf-buffergeometry-tononindexed-copy`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 20 --output benchmarks/results/perf-candidate-020.json`

Baseline: 7.04 ms
Optimized model: 3.542 ms
Speedup: 1.988x
Win: 49.689%
Model: toNonIndexedCopy - 600000 index expansions, itemSize 4

This branch contains the benchmark harness and measured result for this candidate.

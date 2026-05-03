# Candidate 038: WireframeGeometry non-indexed direct position reads

Branch: `perf-wireframegeometry-nonindexed`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 38 --output benchmarks/results/perf-candidate-038.json`

Baseline: 6.131 ms
Optimized model: 1.514 ms
Speedup: 4.049x
Win: 75.305%
Model: wireframeNonIndexed - 1500000 generated entries into push vs pre-sized array

This branch contains the benchmark harness and measured result for this candidate.

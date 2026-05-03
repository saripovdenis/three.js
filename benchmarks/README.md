# Candidate 037: WireframeGeometry indexed direct position reads

Branch: `perf-wireframegeometry-indexed`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 37 --output benchmarks/results/perf-candidate-037.json`

Baseline: 0.61 ms
Optimized model: 0.649 ms
Speedup: 0.94x
Win: -6.431%
Model: wireframeIndexed - 160000 indexed triangle reads

This branch contains the benchmark harness and measured result for this candidate.

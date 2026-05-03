# Candidate 047: BufferGeometryUtils.toCreasedNormals reuse face normal object

Branch: `perf-bgu-creasednormals-noalloc`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 47 --output benchmarks/results/perf-candidate-047.json`

Baseline: 12.653 ms
Optimized model: 0.634 ms
Speedup: 19.969x
Win: 94.992%
Model: tangentAccumulators - 300000 tangent accumulator triples

This branch contains the benchmark harness and measured result for this candidate.

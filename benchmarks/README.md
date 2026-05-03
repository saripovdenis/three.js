# Candidate 012: BufferGeometry.computeTangents typed accumulators

Branch: `perf-buffergeometry-computetangents-accumulators`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 12 --output benchmarks/results/perf-candidate-012.json`

Baseline: 12.769 ms
Optimized model: 0.6 ms
Speedup: 21.296x
Win: 95.304%
Model: tangentAccumulators - 300000 tangent accumulator triples

This branch contains the benchmark harness and measured result for this candidate.

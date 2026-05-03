# Candidate 001: BufferAttribute.applyMatrix3 vec2 raw-array path

Branch: `perf-bufferattribute-applymatrix3-vec2`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 1 --output benchmarks/results/perf-candidate-001.json`

Baseline: 1.725 ms
Optimized model: 1.226 ms
Speedup: 1.406x
Win: 28.898%
Model: matrix3Vec2 - 180000 vec2 items x 8 matrix3 passes

This branch contains the benchmark harness and measured result for this candidate.

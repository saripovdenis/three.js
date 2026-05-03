# Candidate 003: BufferAttribute.applyMatrix4 raw-array path

Branch: `perf-bufferattribute-applymatrix4`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 3 --output benchmarks/results/perf-candidate-003.json`

Baseline: 3.61 ms
Optimized model: 2.535 ms
Speedup: 1.424x
Win: 29.77%
Model: matrix4Vec3 - 150000 vec3 items x 8 matrix4 passes

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 002: BufferAttribute.applyMatrix3 vec3 raw-array path

Branch: `perf-bufferattribute-applymatrix3-vec3`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 2 --output benchmarks/results/perf-candidate-002.json`

Baseline: 2.285 ms
Optimized model: 1.695 ms
Speedup: 1.348x
Win: 25.836%
Model: matrix3Vec3 - 160000 vec3 items x 8 matrix3 passes

This branch contains the benchmark harness and measured result for this candidate.

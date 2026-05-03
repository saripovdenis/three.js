# Candidate 061: VertexNormalsHelper.update direct arrays

Branch: `perf-vertexnormalshelper-update`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 61 --output benchmarks/results/perf-candidate-061.json`

Baseline: 3.781 ms
Optimized model: 2.631 ms
Speedup: 1.437x
Win: 30.409%
Model: matrix4Vec3 - 150000 vec3 items x 8 matrix4 passes

This branch contains the benchmark harness and measured result for this candidate.

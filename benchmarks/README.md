# Candidate 062: VertexTangentsHelper.update direct arrays

Branch: `perf-vertextangentshelper-update`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 62 --output benchmarks/results/perf-candidate-062.json`

Baseline: 3.724 ms
Optimized model: 2.595 ms
Speedup: 1.435x
Win: 30.314%
Model: matrix4Vec3 - 150000 vec3 items x 8 matrix4 passes

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 021: Box3.expandByObject precise direct position scan

Branch: `perf-box3-expandbyobject-precise`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 21 --output benchmarks/results/perf-candidate-021.json`

Baseline: 3.751 ms
Optimized model: 2.595 ms
Speedup: 1.445x
Win: 30.815%
Model: matrix4Vec3 - 150000 vec3 items x 8 matrix4 passes

This branch contains the benchmark harness and measured result for this candidate.

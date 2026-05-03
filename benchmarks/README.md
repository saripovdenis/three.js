# Candidate 055: ConvexHull.setFromObject direct affine reads

Branch: `perf-convexhull-setfromobject`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 55 --output benchmarks/results/perf-candidate-055.json`

Baseline: 3.692 ms
Optimized model: 2.601 ms
Speedup: 1.42x
Win: 29.554%
Model: matrix4Vec3 - 150000 vec3 items x 8 matrix4 passes

This branch contains the benchmark harness and measured result for this candidate.

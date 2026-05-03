# Candidate 005: BufferAttribute.transformDirection raw-array path

Branch: `perf-bufferattribute-transformdirection`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 5 --output benchmarks/results/perf-candidate-005.json`

Baseline: 10.019 ms
Optimized model: 2.814 ms
Speedup: 3.56x
Win: 71.913%
Model: directionMatrix4 - 140000 vec3 items x 8 transform+normalize passes

This branch contains the benchmark harness and measured result for this candidate.

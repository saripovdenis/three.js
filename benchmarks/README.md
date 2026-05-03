# Candidate 004: BufferAttribute.applyNormalMatrix raw-array path

Branch: `perf-bufferattribute-applynormalmatrix`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 4 --output benchmarks/results/perf-candidate-004.json`

Baseline: 9.784 ms
Optimized model: 2.778 ms
Speedup: 3.521x
Win: 71.602%
Model: normalMatrix - 140000 vec3 items x 8 transform+normalize passes

This branch contains the benchmark harness and measured result for this candidate.

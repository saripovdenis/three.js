# Candidate 007: InterleavedBufferAttribute.applyNormalMatrix stride loop

Branch: `perf-interleaved-applynormalmatrix`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 7 --output benchmarks/results/perf-candidate-007.json`

Baseline: 11.117 ms
Optimized model: 3.837 ms
Speedup: 2.897x
Win: 65.485%
Model: interleavedNormal - 120000 interleaved vec3 items, stride 8, x 8 passes

This branch contains the benchmark harness and measured result for this candidate.

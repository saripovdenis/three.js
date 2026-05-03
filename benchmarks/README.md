# Candidate 006: InterleavedBufferAttribute.applyMatrix4 stride loop

Branch: `perf-interleaved-applymatrix4`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 6 --output benchmarks/results/perf-candidate-006.json`

Baseline: 10.513 ms
Optimized model: 4.175 ms
Speedup: 2.518x
Win: 60.289%
Model: interleavedMatrix4 - 120000 interleaved vec3 items, stride 8, x 8 passes

This branch contains the benchmark harness and measured result for this candidate.

# Candidate 008: InterleavedBufferAttribute.transformDirection stride loop

Branch: `perf-interleaved-transformdirection`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 8 --output benchmarks/results/perf-candidate-008.json`

Baseline: 11.17 ms
Optimized model: 4.197 ms
Speedup: 2.661x
Win: 62.423%
Model: interleavedDirection - 120000 interleaved vec3 items, stride 8, x 8 passes

This branch contains the benchmark harness and measured result for this candidate.

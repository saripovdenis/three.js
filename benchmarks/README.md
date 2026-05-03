# Candidate 024: SkinnedMesh.normalizeSkinWeights direct skinWeight loop

Branch: `perf-skinnedmesh-normalizeskinweights`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 24 --output benchmarks/results/perf-candidate-024.json`

Baseline: 10.034 ms
Optimized model: 2.945 ms
Speedup: 3.407x
Win: 70.65%
Model: skinWeightNormalize - 140000 vec3 items x 8 transform+normalize passes

This branch contains the benchmark harness and measured result for this candidate.

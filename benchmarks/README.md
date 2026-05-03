# Candidate 025: SkinnedMesh.applyBoneTransform direct skin arrays

Branch: `perf-skinnedmesh-applybonetransform`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 25 --output benchmarks/results/perf-candidate-025.json`

Baseline: 0.996 ms
Optimized model: 0.881 ms
Speedup: 1.13x
Win: 11.471%
Model: skinBoneReads - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

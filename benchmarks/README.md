# Candidate 050: SceneUtils.sortInstancedMesh direct copy

Branch: `perf-sceneutils-sortinstancedmesh`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 50 --output benchmarks/results/perf-candidate-050.json`

Baseline: 14.005 ms
Optimized model: 3.692 ms
Speedup: 3.794x
Win: 73.64%
Model: attributeCopy - 180000 itemSize-16 attribute copies

This branch contains the benchmark harness and measured result for this candidate.

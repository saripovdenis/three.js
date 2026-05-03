# Candidate 049: SceneUtils.createMeshesFromInstancedMesh direct attribute copy

Branch: `perf-sceneutils-instanced-to-meshes`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 49 --output benchmarks/results/perf-candidate-049.json`

Baseline: 11.994 ms
Optimized model: 3.29 ms
Speedup: 3.645x
Win: 72.565%
Model: attributeCopy - 180000 itemSize-16 attribute copies

This branch contains the benchmark harness and measured result for this candidate.

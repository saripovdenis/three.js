# Candidate 075: OBJExporter mesh normal direct normal-matrix loop

Branch: `perf-objexporter-mesh-normals`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 75 --output benchmarks/results/perf-candidate-075.json`

Baseline: 10.158 ms
Optimized model: 2.872 ms
Speedup: 3.537x
Win: 71.728%
Model: exportNormal - 140000 vec3 items x 8 transform+normalize passes

This branch contains the benchmark harness and measured result for this candidate.

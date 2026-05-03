# Candidate 043: BufferGeometryUtils.toTrianglesDrawMode direct index output

Branch: `perf-bgu-totrianglesdrawmode`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 43 --output benchmarks/results/perf-candidate-043.json`

Baseline: 5.823 ms
Optimized model: 0.856 ms
Speedup: 6.799x
Win: 85.291%
Model: trianglesDrawMode - 1500000 generated entries into push vs pre-sized typed array

This branch contains the benchmark harness and measured result for this candidate.

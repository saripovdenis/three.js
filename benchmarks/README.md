# Candidate 032: Line.computeLineDistances direct position loop

Branch: `perf-line-computelinedistances`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 32 --output benchmarks/results/perf-candidate-032.json`

Baseline: 0.995 ms
Optimized model: 0.89 ms
Speedup: 1.118x
Win: 10.545%
Model: lineDistances - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

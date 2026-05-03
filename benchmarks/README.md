# Candidate 035: LineSegments.computeLineDistances direct loop

Branch: `perf-linesegments-computelinedistances`
Files: ``

Idea: 

## Benchmark

`node benchmarks/perf-candidate-runner.mjs --candidate 35 --output benchmarks/results/perf-candidate-035.json`

Baseline: 1.001 ms
Optimized model: 0.857 ms
Speedup: 1.168x
Win: 14.417%
Model: lineSegmentDistances - 900000 vec3 direct reads

This branch contains the benchmark harness and measured result for this candidate.

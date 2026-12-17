# Atlas 50

Interactive algorithm projects by Ahmad Muntaja Zubair, built with AI assistance. Download the repository, extract it and open **index.html** in a modern browser. No API keys or server required.

Each folder has a demo and a solver. Keep the shared lab.js and ui.css at the root. Edit the sample, run the calculation, inspect the results and export JSON. Intended for small educational datasets. Plot indices start at zero.

## Machine learning

1. [Cluster Map](projects/01-cluster-map/) — Partition coordinates with k-means and inspect within-cluster error.
2. [Neighbor Vote](projects/02-neighbor-vote/) — Classify a new point using nearest neighbors and expose the vote breakdown.
3. [Trend Fit](projects/03-trend-fit/) — Estimate a least-squares trend, residuals and a forecast.
4. [Logit Studio](projects/04-logit-studio/) — Train binary logistic regression and track cross-entropy over 400 epochs.
5. [Density Scout](projects/05-density-scout/) — Find arbitrary-shaped groups and noise with DBSCAN.
6. [Principal Axis](projects/06-principal-axis/) — Compress a two-dimensional cloud onto its strongest PCA direction.
7. [Split Finder](projects/07-split-finder/) — Train a decision stump by minimizing weighted Gini impurity.
8. [Roc Bench](projects/08-roc-bench/) — Sweep score thresholds and integrate the ROC curve with tied scores grouped.
9. [Basket Links](projects/09-basket-links/) — Mine directional product pairs using support, confidence and lift.
10. [Rating Lens](projects/10-rating-lens/) — Recommend unrated items by similarity to other users on shared ratings.

## Language & search

11. [Passage Rank](projects/11-passage-rank/) — Retrieve passages using BM25 with length normalization.
12. [Intent Router](projects/12-intent-router/) — Learn intent probabilities with a multinomial naive Bayes model.
13. [Echo Scan](projects/13-echo-scan/) — Detect near-duplicate passages using word bigram Jaccard similarity.
14. [Edit Trail](projects/14-edit-trail/) — Reconstruct a minimum-cost Levenshtein edit script.
15. [Keyword Lens](projects/15-keyword-lens/) — Extract distinctive words across a corpus with smoothed TF-IDF.
16. [Token Forge](projects/16-token-forge/) — Train byte-pair style character merges and trace vocabulary compression.
17. [Next Word](projects/17-next-word/) — Predict continuations with trigram, bigram and unigram backoff.
18. [Retrieval Audit](projects/18-retrieval-audit/) — Evaluate ranked retrieval with reciprocal rank, recall and average precision.
19. [Context Cutter](projects/19-context-cutter/) — Build overlapping word windows and measure repeated context for RAG.
20. [Brief Graph](projects/20-brief-graph/) — Rank sentences by graph centrality and extract a two-line summary.

## Optimization

21. [Route Planner](projects/21-route-planner/) — Find the cheapest directed route with Dijkstra and reconstruct its stops.
22. [Cable Grid](projects/22-cable-grid/) — Connect sites with a minimum spanning tree using Prim’s algorithm.
23. [Flow Works](projects/23-flow-works/) — Compute maximum network throughput using residual augmenting paths.
24. [Critical Path](projects/24-critical-path/) — Compute earliest completion and identify the dependency chain that sets the deadline.
25. [Pack Smart](projects/25-pack-smart/) — Select the most valuable set of items under a capacity limit with 0/1 knapsack.
26. [Shift Match](projects/26-shift-match/) — Maximize one-to-one assignments with augmenting paths in a bipartite graph.
27. [Tour Solver](projects/27-tour-solver/) — Solve a closed traveling salesperson tour exactly with bitmask memoization.
28. [Room Allocator](projects/28-room-allocator/) — Minimize rooms while scheduling overlapping classes with reusable end times.
29. [Frontier Lab](projects/29-frontier-lab/) — Find non-dominated options when minimizing cost and maximizing quality.
30. [Alignment Engine](projects/30-alignment-engine/) — Align two time series with dynamic time warping and reconstruct the optimal path.

## Signals & data

31. [Spectrum Desk](projects/31-spectrum-desk/) — Resolve frequency peaks with a one-sided discrete Fourier transform.
32. [State Tracker](projects/32-state-tracker/) — Denoise a scalar random walk using a Kalman filter and track uncertainty.
33. [Outlier Radar](projects/33-outlier-radar/) — Flag robust outliers using median absolute deviation and modified z-scores.
34. [Regime Split](projects/34-regime-split/) — Locate the best single change point by minimizing within-segment squared error.
35. [Holt Forecast](projects/35-holt-forecast/) — Extrapolate a trend with double exponential smoothing and measure in-sample errors.
36. [Bootstrap Lab](projects/36-bootstrap-lab/) — Estimate a percentile interval for a sample mean with 2000 seeded resamples.
37. [Lag Finder](projects/37-lag-finder/) — Align two recordings by maximizing normalized cross-correlation over candidate delays.
38. [Wavelet Bench](projects/38-wavelet-bench/) — Decompose a signal into Haar coefficients and reconstruct it after thresholding.
39. [Kernel Vision](projects/39-kernel-vision/) — Apply Sobel edge detection to a grayscale matrix and inspect gradient magnitude.
40. [Peak Survey](projects/40-peak-survey/) — Find isolated local maxima using a height cutoff and minimum spacing.

## Computer systems

41. [Cache Arena](projects/41-cache-arena/) — Compare FIFO, LRU and optimal page replacement on the same trace.
42. [Quantum Queue](projects/42-quantum-queue/) — Simulate round-robin CPU scheduling with arrival times and waiting metrics.
43. [Branch Lab](projects/43-branch-lab/) — Replay a taken/untaken trace through a two-bit saturating branch predictor.
44. [Disk Dispatch](projects/44-disk-dispatch/) — Compare seek distance for arrival order, shortest seek and upward LOOK.
45. [Heap Match](projects/45-heap-match/) — Measure allocation failures and fragmentation for three memory placement policies.
46. [Prefix Press](projects/46-prefix-press/) — Construct a Huffman codebook and compare payload bits to UTF-8 before metadata.
47. [Bucket Gate](projects/47-bucket-gate/) — Replay a token bucket rate limiter and explain rejected requests.
48. [Queue Farm](projects/48-queue-farm/) — Compare round-robin and earliest-free dispatch across identical workers.
49. [Deadlock Watch](projects/49-deadlock-watch/) — Detect circular waits by finding strongly connected components with Tarjan’s algorithm.
50. [Pipeline Scope](projects/50-pipeline-scope/) — Estimate RAW stalls for a five-stage in-order CPU with and without forwarding.

## Verification

Use Node.js 20 or later from the repository root. No packages are required.

```sh
node test.cjs
node verify.cjs
```

The first suite runs every sample twice, checks numerical output and exercises a separate reference case for each project. The second loads the actual HTML samples and tests run, invalid input and reset using simulated DOM and canvas objects. It does not test visual rendering.

## Reading the plots

The horizontal axis usually shows a zero-based row, step or bin index. Scatter plots use the supplied coordinates, ROC uses false-positive and true-positive rates, and Spectrum Desk uses frequency in Hz. Use the JSON panel for exact field names and ordering. Exported numbers are rounded to five decimal places.

## Scope

These projects are compact teaching tools. Use the input formats shown in each demo. The models learn from the data you enter and do not include pretrained weights. Large inputs, unusually scaled features, and noisy data may yield unstable results. Calculations run locally without analytics, account setup or data uploads.

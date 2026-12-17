# Deadlock Watch

Detect circular waits by finding strongly connected components with Tarjan’s algorithm.

Open index.html in this folder with the repository extracted. Each row names a waiting process and the process it depends on.

```text
P1 P2
P2 P3
P3 P1
P4 P2
P5 P6
P6 P5
```

[Algorithm](solve.js) · [Gallery](../../README.md)

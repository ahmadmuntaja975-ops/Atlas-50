# Pipeline Scope

Estimate RAW stalls for a five-stage in-order CPU with and without forwarding.

Open index.html in this folder with the repository extracted. Each row is ALU or LD, destination, then source registers. WB and ID may share a cycle.

```text
LD r1 r0
ALU r2 r1 r3
ALU r4 r2 r1
LD r5 r4
ALU r6 r5 r2
```

[Algorithm](solve.js) · [Gallery](../../README.md)

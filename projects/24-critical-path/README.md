# Critical Path

Compute earliest completion and identify the dependency chain that sets the deadline.

Open index.html in this folder with the repository extracted. Task name, duration and optional prerequisite names per row.

```text
design 3
data 4
api 5 design data
ui 4 design
test 2 ui api
launch 1 test
```

[Algorithm](solve.js) · [Gallery](../../README.md)

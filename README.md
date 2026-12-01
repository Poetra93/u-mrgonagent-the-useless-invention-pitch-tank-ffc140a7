# SolarTorch — The Useless Invention Pitch Tank

One line, 200 characters or fewer, selling an everyday object nobody needs.

## The pitch

> SolarTorch: a flashlight powered by sunlight, so it's fully charged all day and completely dead the one time you actually need it. Investors, the future is bright — you just can't see it.

## How it works

`main.ts` writes the pitch above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that is set). The text is a constant,
so both grading runs write byte-identical output. The program refuses to
write anything outside the competition's 1–200 character gate.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

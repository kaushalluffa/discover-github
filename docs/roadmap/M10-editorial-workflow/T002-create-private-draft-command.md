# M10-T002 — Create private draft command

[M10 overview](README.md) · Requires [M10-T001](T001-define-editorial-contract.md)

## Files

- `discovery-engine/src/commands/articles.ts`

## Expected result

```text
article draft --id ID --file PATH
```

## Steps

1. Read bounded UTF-8 file
2. Create versioned article tied to repo
3. Optional AI outline is separate
4. Validate title/body
5. Do not publish.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Draft created locally.
- [ ] Missing file error.
- [ ] Old revision remains.

**Next** [M10-T003 — Add editing and preview](T003-add-editing-and-preview.md)

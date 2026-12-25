# M10-T002 — Create private draft command

[M10 overview](README.md)

## Read first

[Node.js file system guide](https://nodejs.org/api/fs.html) — Compare readFile and createReadStream. How would you enforce a size limit before loading an entire draft?

## Files to create or modify

- **Create** `discovery-engine/src/commands/articles.ts`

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

**Next** [M10-T003 — Add editing and preview](T003-add-editing-and-preview.md)

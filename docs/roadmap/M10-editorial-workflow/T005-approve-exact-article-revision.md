# M10-T005 — Approve exact article revision

[M10 overview](README.md)

## Read first

[GitHub’s review rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) — Use stale pull request approvals as a model. What should happen when someone edits an approved article?

## Files to create or modify

- **Create** `discovery-engine/src/database/editorial.ts`

## Expected result

```text
approveArticle(id: string, revision: number): Promise<Approval>
```

## Steps

1. Store approved revision hash
2. Editor changes create new draft, never mutate approved copy
3. Explicit withdrawal independent of repo.

**Next** [Publish selected repos](../M11-selective-publishing/README.md)

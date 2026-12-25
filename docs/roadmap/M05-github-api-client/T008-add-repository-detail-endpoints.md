# M05-T008 — Add repository detail endpoints

[M05 overview](README.md) · Requires [M05-T007](T007-implement-request-scheduler.md)

## Files

- `discovery-engine/src/github/repositories.ts`

## Expected result

```text
getRepository(owner: string, repo: string): Promise<Detail>
```

## Steps

1. Encode path segments
2. Use full metadata endpoint for actual stars/forks/topics
3. Verify ID matches expected
4. Classify inaccessible 404 separately
5. Do not treat forks/watchers as stars.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Mock detail returns zero stars and correct subscriber distinction.
- [ ] Renamed identity preserved.

**Next** [M05-T009 — Add health and usage CLI](T009-add-health-and-usage-cli.md)

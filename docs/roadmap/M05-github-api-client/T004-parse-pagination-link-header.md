# M05-T004 — Parse pagination Link header

[M05 overview](README.md) · Requires [M05-T003](T003-implement-response-validation.md)

## Files

- `discovery-engine/src/github/pagination.ts`

## Expected result

```text
nextRepositoryUrl(link: string | null): string | null
```

## Steps

1. Parse rel=next URL rather than invent page number
2. Enforce https API origin, /repositories path and valid since cursor
3. Preserve other approved query parameters.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Missing next returns null.
- [ ] Malicious host or malformed next rejected.
- [ ] Fixture cursor matches.

## Coding notes

Fixture: `<https://api.github.com/repositories?since=101>; rel="next"`. Expected next URL ends in since=101. If the Link header contains rel="prev" plus rel="next", choose next only. If next is absent, return null. Reject URLs with other hosts, non-HTTPS scheme, credentials, incorrect path or invalid ID. Preserve a validated next URL rather than generating page=2. Do not follow a redirect carrying the token off the approved origin.

**Next** [M05-T005 — Track API rate limits](T005-track-api-rate-limits.md)

# M00-T005 — Define discovery scope and budget

[M00 overview](README.md) · Requires [M00-T004](T004-compare-website-frameworks.md)

## Files

- `docs/decisions/ADR-004-discovery.md`

## Expected result

```text
Budget = { maxPages, maxRequests, maxMinutes }
```

## Steps

1. Verify GitHub listing response fields and API version
2. Estimate inventory sizes and time at measured page throughput
3. Decide detail-enrichment coverage, daily manual window, disk cap
4. Acknowledge old private-to-public IDs may be missed.

## Commands

```bash
git status --short --untracked-files=all -- docs/decisions/ADR-004-discovery.md
git diff -- docs/decisions/ADR-004-discovery.md
```

## Checks

- [ ] Budget and stop conditions recorded.
- [ ] Unknown stars distinguished from zero.
- [ ] No claim of exhaustive snapshot.

**Next** [M00-T006 — Specify card and detail contract](T006-specify-card-and-detail-contract.md)

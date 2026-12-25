# M12-T007 — Define card component contract

[M12 overview](README.md) · Requires [M12-T006](T006-create-basic-routes-and-states.md)

## Files

- `discover-github/src/components/repository-card.tsx`

## Expected result

```text
RepositoryCard({ repo, saved, onSave })
```

## Steps

1. Use shadcn Card with name/full_name, description, stars/forks/language/topic tags and links
2. Show unknown stats explicitly
3. Avoid clickable nesting
4. Responsive truncation.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Zero vs unknown rendered.
- [ ] Long name wraps.
- [ ] Keyboard link/button works.

**Next** [M12-T008 — Test framework build and responsive shell](T008-test-framework-build-and-responsive-shell.md)

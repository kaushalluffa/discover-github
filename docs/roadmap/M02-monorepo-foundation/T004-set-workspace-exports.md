# M02-T004 — Define engine module boundaries

[M02 overview](README.md)

## Read first

[Node.js packages](https://nodejs.org/api/packages.html) — How does the type field affect imports inside each package?

## Files to create or modify

- **Optional notes** `docs/contracts/module-boundaries.md`

## Expected result

The website reads published fields. It never imports the private engine code.

## Steps

1. Map engine commands to discovery-engine/src/commands/, API access to src/github/, private persistence to src/database/ and pure helpers to src/shared/. Add each folder with its first implementation.
2. Map public queries to discover-github/src/lib/. Share only the public schema between the two packages.
3. Review imports for dependencies on sibling source files.

## Troubleshooting

Keep private engine modules out of the website.

**Next** [M02-T007 — Define environment validation](T007-define-environment-validation.md)

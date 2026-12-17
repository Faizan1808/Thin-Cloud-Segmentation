# Contributing

Thank you for helping improve this research software.

## Before making changes

- Read the root README and relevant documentation.
- Do not commit datasets, credentials, local environments or large generated outputs.
- Keep notebook changes reproducible and explain preprocessing changes.
- Preserve geographic separation between train, validation and test ROIs.

## Suggested workflow

1. Create a focused branch: `feature/short-description` or `fix/short-description`.
2. Make a small, well-scoped change.
3. Run frontend build and relevant backend checks.
4. Update docs when behavior, endpoints or configuration changes.
5. Open a pull request describing motivation, implementation and tests.

## Commit message examples

- `docs: add API deployment guide`
- `feat: validate GeoTIFF band selection`
- `fix: handle missing model file`
- `test: add prediction input validation`

## Pull request checklist

- [ ] Change is described clearly.
- [ ] Tests or manual verification are documented.
- [ ] No secrets or restricted data are included.
- [ ] README/API docs are updated if needed.
- [ ] Scientific claims are supported by measured results.

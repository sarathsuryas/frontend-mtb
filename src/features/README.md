# Features

Each folder in this directory is a self-contained business capability (for
example `products`, `checkout`, or `auth`). Group code by feature, not by file
type.

## Naming

Use kebab-case and name the feature after what the business does, not the
technology: `user-profile`, not `profile-components`.

## Standard layout

Every feature follows the same internal shape:

```text
<feature>/
├── api/          # requests and data access for this feature
├── components/   # UI that belongs to this feature
├── hooks/        # feature-specific hooks
├── model/        # types, state, validation schemas
└── index.ts      # public API — the only thing other code may import
```

Copy `_template/` to start a new feature, then delete the parts you do not need.

## Import rules

- A feature may import from `shared/` and from its own files.
- A feature must not import another feature's internals. Import from that
  feature's `index.ts` instead.
- `shared/` must not import from `features/`, `pages/`, or `app/`.
- `pages/` composes features for a route.
- `app/` wires providers, the router, and global styles.

## Adding a feature

1. Copy `_template/` to `src/features/<feature-name>/`.
2. Build the feature inside its own folder.
3. Export only what other code needs from `index.ts`.

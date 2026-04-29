# Membership Access

Paid memberships, gated content, drip schedules, member benefits, trials, grace.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `membership.tiers`
- `membership.access-rules`
- `membership.protected-content`
- `membership.drip-schedules`
- `membership.benefits`
- `membership.trials`
- `membership.member-states`

## Hard dependencies

- `auth-core`
- `entitlements-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.

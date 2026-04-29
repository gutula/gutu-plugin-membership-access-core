/** Host-plugin contribution for membership-access-core.
 *
 *  Paid memberships, gated content, drip schedules, member benefits, trials, grace.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { membershipAccessCoreRoutes } from "./routes/membership-access-core";

export const hostPlugin: HostPlugin = {
  id: "membership-access-core",
  version: "1.0.0",
  manifest: {
    label: "Membership Access",
    description: "Paid memberships, gated content, drip schedules, member benefits, trials, grace.",
    icon: "BadgeCheck",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","entitlements-core"],
  resources: [
      "membership.tiers",
      "membership.access-rules",
      "membership.protected-content",
      "membership.drip-schedules",
      "membership.benefits",
      "membership.trials",
      "membership.member-states"
  ],
  migrate,
  routes: [
    { mountPath: "/membership-access", router: membershipAccessCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";

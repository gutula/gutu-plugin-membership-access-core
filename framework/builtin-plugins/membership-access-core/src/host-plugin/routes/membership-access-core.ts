/** membership-access-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const membershipAccessCoreRoutes = new Hono();
membershipAccessCoreRoutes.use("*", requireAuth);

membershipAccessCoreRoutes.get("/", (c) => c.json({
  plugin: "membership-access-core",
  status: "scaffold",
  resources: ["membership.tiers","membership.access-rules","membership.protected-content","membership.drip-schedules","membership.benefits","membership.trials","membership.member-states"],
}));

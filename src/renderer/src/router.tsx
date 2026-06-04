import {
  createHashHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { Layout } from "./components/layout";
import { ActivityPage } from "./routes/activity";
import { AuthenticatorCodesPage } from "./routes/authenticator-codes";
import { CertificatesPage } from "./routes/certificates";
import { FingerprintsPage } from "./routes/fingerprints";
import { InterfacesPage } from "./routes/interfaces";
import { OpenPgpPage } from "./routes/openpgp";
import { OtpSlotsPage } from "./routes/otp-slots";
import { OverviewPage } from "./routes/overview";
import { PasskeysPage } from "./routes/passkeys";
import { PinsResetsPage } from "./routes/pins-and-resets";
import { SettingsPage } from "./routes/settings";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: OverviewPage,
});

const routes = [
  createRoute({ getParentRoute: () => rootRoute, path: "/passkeys", component: PasskeysPage }),
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/fingerprints",
    component: FingerprintsPage,
  }),
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/authenticator-codes",
    component: AuthenticatorCodesPage,
  }),
  createRoute({ getParentRoute: () => rootRoute, path: "/otp-slots", component: OtpSlotsPage }),
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/certificates",
    component: CertificatesPage,
  }),
  createRoute({ getParentRoute: () => rootRoute, path: "/openpgp", component: OpenPgpPage }),
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/interfaces",
    component: InterfacesPage,
  }),
  createRoute({
    getParentRoute: () => rootRoute,
    path: "/pins-and-resets",
    component: PinsResetsPage,
  }),
  createRoute({ getParentRoute: () => rootRoute, path: "/activity", component: ActivityPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/settings", component: SettingsPage }),
];

const routeTree = rootRoute.addChildren([indexRoute, ...routes]);

export const router = createRouter({
  routeTree,
  history: createHashHistory(),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

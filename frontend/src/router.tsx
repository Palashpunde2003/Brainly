import { createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router";

import PublicLayout from "./layouts/PublicLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import LoginPage from "./routes/public/login";
import SignupPage from "./routes/public/signup";
import LandingPage from "./routes/public";
import DashboardPage from "./routes/dashboard";

const RootLayout = () => <Outlet />;
const rootRoute = createRootRoute({component: RootLayout});

const publicRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: PublicLayout,
});

const landingRoute = createRoute({
    getParentRoute: () => publicRoute,
    path: '',
    component: LandingPage,
});

const signupRoute = createRoute({
    getParentRoute: () => publicRoute,
    path: "signup",
    component: SignupPage,
});

const loginRoute = createRoute({
    getParentRoute: () => publicRoute,
    path: "login",
    component: LoginPage,
});

const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "dashboard",
    component: DashboardLayout,
})

const dashboardIndexRoute =
    createRoute({
        getParentRoute: () => dashboardRoute,
        path: "",
        component: DashboardPage,
    });

const routeTree = rootRoute.addChildren([
    publicRoute.addChildren([
        landingRoute,
        loginRoute,
        signupRoute,
    ]),

    dashboardRoute.addChildren([
        dashboardIndexRoute,
    ])
]);

export const router = createRouter({ routeTree });
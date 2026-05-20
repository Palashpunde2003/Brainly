import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute('/_auth')({
    component: PublicLayoutWrapper,
});

function PublicLayoutWrapper() {
    return (
        <main className="min-h-screen flex items-center justify-center">
            <Outlet />
        </main>
    )
}
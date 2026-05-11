import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/_public/')({
    component: LandingPage,
});

function LandingPage() {
    return(
        <main className="p-6">
            <h1 className="text-3xl font-bold">
                Landing Page
            </h1>
        </main>
    )
}

import { createFileRoute } from "@tanstack/react-router";
import { useContent } from "../../hooks/useContent";
import ContentGrid from "../../components/content/ContentGrid";


export const Route = createFileRoute('/dashboard/')({
    component: DashboardPage,
})

function DashboardPage() {
    const { contentQuery , deleteMutation } = useContent();
    const contents = contentQuery.data ?? [];
    console.log(contents);

    return (
        <div className="space-y-8">

            <section className="rounded-xl border border-slate-200 p-6 shadow-sm bg-white">
                <h2 className="text-xl font-semibold mb-4">Recently Added Content</h2>

                {contentQuery.isLoading ? (
                    <p>Loading content...</p>
                ) : contents.length === 0 ? (
                    <p>No content uploaded yet.</p>
                ) : (
                    <ContentGrid
                        limit={3}
                        contents={contents}
                        onDelete={(id) => deleteMutation.mutate(id)}
                    />
                )}
            </section>
        </div>
    );
}
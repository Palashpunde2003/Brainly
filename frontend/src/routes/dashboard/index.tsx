import { createFileRoute } from "@tanstack/react-router";
import UploadContent from "../../components/content/UploadContent";
import { useContent } from "../../hooks/useContent";

export const Route = createFileRoute('/dashboard/')({
    component: DashboardPage,
})

function DashboardPage() {
    const { contentQuery , deleteMutation } = useContent();
    const content = contentQuery.data ?? [];

    return (
        <div className="space-y-8">
            <UploadContent />

            <section className="rounded-xl border border-slate-200 p-6 shadow-sm bg-white">
                <h2 className="text-xl font-semibold mb-4">Your Content</h2>

                {contentQuery.isLoading ? (
                    <p>Loading content...</p>
                ) : content.length === 0 ? (
                    <p>No content uploaded yet.</p>
                ) : (
                    <div className="space-y-3">
                        {content.map((item: any) => (
                            <div key={item._id}
                                className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-sm text-slate-600">Type: {item.type}</p>
                                        {item.link && (
                                            <a href={item.link} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                            Open link
                                            </a>
                                        )}
                                        {item.tags?.length > 0 && (
                                            <p className="text-sm text-slate-600">Tags: {item.tags.map((tag: any) => tag.title || tag).join(', ')}</p>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => deleteMutation.mutate(item._id)}
                                        className="self-start rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 md:self-center"
                                    >
                                        Delete
                                    </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
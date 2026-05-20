import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react';
import { useContent } from "../../../hooks/useContent";
import ContentGrid from "../../../components/content/ContentGrid";
import type { ContentType } from '../../../types/content';
import { Columns2, LayoutGrid, Tag, FileText, ChevronDown } from "lucide-react";

export const Route = createFileRoute('/dashboard/content/')({
  component: ContentPage,
})

function ContentPage() {
    const [selectedType, setSelectedType] = useState("all");
    const [selectedSort, setSelectedSort] = useState("newest");
    const [viewMode, setViewMode] = useState<"grid" | "row">("grid");
    const [tagSearch, setTagSearch] = useState("");
    const [showTagsDropdown, setShowTagsDropdown] = useState(false);

    const { contentQuery , deleteMutation } = useContent();
    const contents = contentQuery.data ?? [];

    const recentTags = useMemo(() => {
        const tagMap = new Map();

        contents.forEach((content: any) => {
            content.tags?.forEach((tag: any) => {
                if(!tagMap.has(tag.title)) {
                    tagMap.set(tag.title, tag);
                }
            });
        });

        return Array.from(tagMap.values())
                    .slice(0,5)
                    .map((tag: any) => tag.title);
    }, [contents]);

    const filteredContents = useMemo(() => {
        let filtered = [...contents];

        if (selectedType !== "all") {
            filtered = filtered.filter(
                (content) => content.type === selectedType
            );
        }

        if (tagSearch.trim()) {
            filtered = filtered.filter((content) =>
                content.tags?.some((tag: any) =>
                    tag.title
                        .toLowerCase()
                        .includes(tagSearch.toLowerCase())
                )
            );
        }

        switch (selectedSort) {
            case "newest":
                filtered.sort(
                    (a, b) => 
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );
                break;
            
            case "oldest":
                filtered.sort(
                    (a, b) => 
                        new Date(a.createdAt).getTime() -
                        new Date(b.createdAt).getTime()
                );
                break;

            case "a-z":
                filtered.sort(
                    (a, b) => 
                        a.title.localeCompare(b.title)
                );
                break;

            case "z-a":
                filtered.sort(
                    (a, b) => 
                        b.title.localeCompare(a.title)
                );
                break;
            
            default:
                break;
        }

        return filtered;
    }, [contents, selectedType, tagSearch, selectedSort]);

    const contentTypes: ("all" | ContentType)[] = ["all", "image", "pdf", "link", "audio", "text", "video"];

    return (
        <div className="space-y-8">
            <section className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4 flex flex-wrap items-center gap-4">
                <div className="relative">
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm font-medium outline-none hover:border-slate-300"
                    >
                        {contentTypes.map((type) => (
                            <option key={type} value={type}>
                                {type === "all" ? "All Types" : type}
                            </option>
                        ))}  
                    </select>
                    <ChevronDown className="size-4 absolute right-3 top-3 text-slate-500 pointer-events-none" />
                </div>

                <div className="relative">
                    <button 
                        onClick={() => setShowTagsDropdown((prev) => !prev)}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium hover:border-slate-300"
                    >
                        <Tag className="size-4" />
                        Tags
                        <ChevronDown className="size-4 text-slate-500" />
                    </button>

                    {showTagsDropdown && (
                        <div className="absolute top-14 left-0 z-20 w-72 rounded-2xl border border-slate-200 bg-white shadow-xl">
                            <div className="p-3 border-b border-slate-100">
                                <input
                                    type="text"
                                    placeholder="Search tags..."
                                    value={tagSearch}
                                    onChange={(e) => setTagSearch(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400"
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative">
                    <select
                        value={selectedSort}
                        onChange={(e) => setSelectedSort(e.target.value)}
                        className="appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 pr-10 text-sm font-medium outline-none hover:border-slate-300"
                    >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                        <option value="a-z">Alphabetically (A-Z)</option>
                        <option value="z-a">Alphabetically (Z-A)</option>
                    </select>
                    <ChevronDown className="size-4 absolute right-3 top-3 text-slate-500 pointer-events-none" />
                </div>

                <div className="ml-auto flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
                    <button
                        onClick={() => setViewMode("grid")}
                        className={`rounded-lg p-2 transition ${
                        viewMode === "grid"
                            ? "bg-black text-white"
                            : "hover:bg-slate-200"
                        }`}
                    >
                        <LayoutGrid className="size-4" />
                    </button>

                    <button
                        onClick={() => setViewMode("row")}
                        className={`rounded-lg p-2 transition ${
                        viewMode === "row"
                            ? "bg-black text-white"
                            : "hover:bg-slate-200"
                        }`}
                    >
                        <Columns2 className="size-4" />
                    </button>
                </div>
            </section>
            


            <section className="rounded-2xl border border-slate-200 p-6 shadow-sm bg-white">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-semibold">Your Content</h2>

                    <span className="text-sm text-slate-500">
                        {filteredContents.length} items
                    </span>
                </div>

                {contentQuery.isLoading ? (
                    <p className="text-slate-500">Loading content...</p>
                ) : filteredContents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <FileText className="size-12 text-slate-300 mb-4" />

                        <h3 className="text-lg font-semibold text-slate-700">
                        No content uploaded yet
                        </h3>

                        <p className="text-sm text-slate-500 mt-1">
                        Upload PDFs, tweets, videos, and links to build your knowledge base.
                        </p>
                    </div>
                ) : (
                    <ContentGrid
                        contents={filteredContents}
                        viewMode={viewMode}
                        onDelete={(id) => deleteMutation.mutate(id)}
                    />
                )}
            </section>
        </div>
    );
}
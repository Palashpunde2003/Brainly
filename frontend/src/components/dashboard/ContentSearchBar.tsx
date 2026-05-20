import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDebounce } from "../../hooks/useDebounce.ts"
import {searchContentApi} from "../../api/content.ts";
import type { Content } from "../../types/content.ts";
import { useSearchContent } from "../../hooks/useSearchContent.ts";

export const SearchBar = () => {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const debouncedQuery = useDebounce(query, 500);
    const searchQuery = useSearchContent(debouncedQuery);
    const results = searchQuery.data ?? [];

    const handleSelectResult = (contentId: string) => {
        navigate({ to: `/dashboard/content/${contentId}` });
        setQuery("");
    };

    return (
        <div className="relative w-96">
            <input
                type="text"
                placeholder="Search your Knowledge Base"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full border p-3 rounded-lg"
            />

            {results.length > 0 && (
                <div className="absolute w-full bg-white border rounded-lg mt-1 shadow-lg z-10">
                    {results.map((item) => (
                        <div
                            key={item._id}
                            onClick={() => handleSelectResult(item._id)}
                            className="p-3 hover:bg-gray-100 cursor-pointer"
                        >
                            <p>{item.title}</p>

                            <span className="text-xs text-gray-500">
                                {item.type}
                            </span>
                        </div>
                    ))}
                </div>
            )}

            {searchQuery.isLoading && (
                <p className="mt-2 text-sm text-gray-500">
                    Loading...
                </p>
            )}

            {searchQuery.error && (
                <p>Error loading results</p>
            )}
        </div>
    )

}
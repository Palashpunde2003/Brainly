import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce.ts"
import {searchContentApi} from "../../api/content.ts";
import type { Content } from "../../types/content.ts";

export const SearchBar = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Content[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        const fetchResult = async () => {
            if(debouncedQuery.length < 2) {
                setResults([]);
                return;
            }

            try {
                setLoading(true);
                const data = await searchContentApi(debouncedQuery);
                console.log(data);
                setResults(data);

            } catch (err: any) {
                console.log(err.response.data);
                setError(err?.response?.data?.message || err?.message || 'Search Failed');
            
            } finally {
                setLoading(false);
            }
        };
        fetchResult();
    }, [debouncedQuery]);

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

            {loading && (
                <p className="mt-2 text-sm text-gray-500">
                    Loading...
                </p>
            )}
        </div>
    )

}
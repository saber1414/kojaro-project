import axios from "axios";
import { SearchResult } from "@/types/search";
import { useEffect, useState } from "react";

const empty: SearchResult = {
    articles: [],
    articleCategory: [],
    total: 0,
    articleTotal: 0,
    categoryTotal: 0
};

export const useSearch = (query: string, limit: 6) => {
    const [result, setResult] = useState<SearchResult>(empty);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const q = query.trim();

        if (q.length < 2) {
            setResult(empty);
            setError(null);
            setIsLoading(false);
            return
        };

        const controller = new AbortController();
        const timer = setTimeout(async () => {
            setIsLoading(true);
            setError(null);
            try {
                const result = await axios.get(
                    `/api/search?q=${encodeURIComponent(q)}&limit=${limit}`,
                    { signal: controller.signal }
                );
                setResult(result.data.data ?? empty)
            } catch (err: any) {
                if (err.name !== "CanceledError" && err.code !== "ERR_CANCELED") {
                    setError("خطا در جست‌وجو");
                    setResult(empty);
                }
            } finally {
                setIsLoading(false)
            }
        }, 300);

        return () => {
            clearTimeout(timer),
                controller.abort()
        }
    }, [query, limit]);

    return { ...result, isLoading, error }
};
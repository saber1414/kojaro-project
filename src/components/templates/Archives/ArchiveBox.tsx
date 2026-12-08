"use client"
import { useCallback, useState } from 'react'
import ReviewingContent from './ReviewingContent';
import Contents from './Contents';
import { useRouter, useSearchParams } from 'next/navigation';

export type ArchiveFilters = {
    categories: string[];
    authors: string[];
    timeRange: "all" | "last24Hours" | "lastWeek" | "lastMonth";
    readingTime: "all" | "under5" | "5to30" | "over30";
    searchCategory: string;
    searchAuthor: string
}

const ArchiveBox = () => {
    const router = useRouter()
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get("category") ?? "";

    const [filters, setFilters] = useState<ArchiveFilters>({
        categories: initialCategory ? [initialCategory] : [],
        authors: [],
        timeRange: "all",
        readingTime: "all",
        searchCategory: "",
        searchAuthor: "",
    });

    const resetAll = useCallback(() => {
        setFilters({
            categories: [],
            authors: [],
            timeRange: "all",
            readingTime: "all",
            searchCategory: "",
            searchAuthor: "",
        });       
        router.replace("/archive")
    }, [router]);

    return (
        <div className='mt-8 container'>
            <div className="flex gap-x-4">
                <div className="lg:w-[25%] w-0 lg:basis-[25%] basis-0 lg:block hidden">
                    <ReviewingContent 
                    filters={filters} 
                    setFilters={setFilters} 
                     onReset={resetAll}
                    />
                </div>
                <div className="lg:w-[75%] lg:basis-[75%] w-full basis-full">
                    <Contents filters={filters} />
                </div>
            </div>
        </div>
    )
}

export default ArchiveBox;
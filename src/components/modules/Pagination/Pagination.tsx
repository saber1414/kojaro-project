"use client"
import React from 'react';

type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    if (totalPages <= 1) return null;

    const getPages = (): (number | "...")[] => {
        const pages: (number | "...")[] = [];
        const delta = 1; 

        const left = Math.max(2, currentPage - delta);
        const right = Math.min(totalPages - 1, currentPage + delta);

        pages.push(1);
        if (left > 2) pages.push("...");

        for (let i = left; i <= right; i++) pages.push(i);

        if (right < totalPages - 1) pages.push("...");
        if (totalPages > 1) pages.push(totalPages);

        return pages;
    };

    const pages = getPages();

    const goTo = (page: number) => {
        if (page < 1 || page > totalPages || page === currentPage) return;
        onPageChange(page);
    };

    return (
        <ul className='mt-10 flex items-center gap-x-4'>
            <li>
                <button
                    type="button"
                    onClick={() => goTo(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className='cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed'
                >
                    <svg width="16" className='fill-gray-400' height="16" viewBox="0 0 256 256">
                        <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"></path>
                    </svg>
                </button>
            </li>
            {pages.map((p, index) =>
                p === "..." ? (
                    <li key={`ellipsis-${index}`} className="text-gray-400">...</li>
                ) : (
                    <li key={p}>
                        <button
                            type='button'
                            onClick={() => goTo(p)}
                            className={`cursor-pointer flex items-center justify-center mb-1 w-8 h-8 rounded-full ${
                                p === currentPage
                                    ? "bg-dark text-white"
                                    : "text-gray-500 hover:bg-gray-100"
                            }`}
                        >
                            {p}
                        </button>
                    </li>
                )
            )}
            <li>
                <button
                    type="button"
                    onClick={() => goTo(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    className='cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed'
                >
                    <svg width="16" height="16" className='fill-gray-400' viewBox="0 0 256 256">
                        <path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"></path>
                    </svg>
                </button>
            </li>
        </ul>
    );
};

export default Pagination;
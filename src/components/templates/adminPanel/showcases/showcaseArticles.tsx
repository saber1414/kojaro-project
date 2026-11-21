"use client";

import Link from "next/link";

type ShowcaseArticleItem = {
    order?: number;
    article:
    | string
    | {
        _id: string;
        title?: string;
        slug?: string;
        coverImage?: string | null;
        status?: string;
    };
};

type ShowcaseArticlesProps = {
    articles: ShowcaseArticleItem[];
    _id: string;
    onClose: () => void;
};

const ShowcaseArticles = ({ articles, onClose }: ShowcaseArticlesProps) => {
    const items = (articles || [])
        .map((item) => {
            const article =
                typeof item.article === "object" && item.article !== null
                    ? item.article
                    : null;
            return article
                ? { order: item.order ?? 0, article }
                : null;
        })
        .filter(Boolean)
        .sort((a, b) => (a!.order ?? 0) - (b!.order ?? 0));

    return (
        <div
            onClick={onClose}
            className="fixed bg-overview z-20 top-0 right-0 left-0 bottom-0"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-[60%] p-4 bg-gray-50 mx-auto my-0 right-0 left-0 absolute top-[10%] flex flex-col"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className="block w-1 h-5 absolute right-0 bg-blueMenu"></span>
                        <span className="text-[14px]">مقالات لیست</span>
                    </div>
                    <button type="button" onClick={onClose} className="cursor-pointer">
                        <svg
                            width="16"
                            height="16"
                            className="fill-gray-300"
                            viewBox="0 0 256 256"
                        >
                            <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path>
                        </svg>
                    </button>
                </div>
                <span className="w-full h-px block bg-gray-200 mt-4 mb-4"></span>
                {items.length === 0 ? (
                    <p className="text-[13px] text-gray-500 text-center py-6">
                        مقاله‌ای در این لیست نیست
                    </p>
                ) : (
                    <ul className="flex flex-col gap-y-2 max-h-96 overflow-y-auto">
                        {items.map((item) => (
                            <li
                                key={item!.article._id}
                                className="bg-white border border-gray-100 rounded-sm px-3 py-2 flex items-center justify-between"
                            >
                                <Link
                                    href={`/adminPanel/articles?id=${item!.article._id}`}
                                    className="text-[13px] text-gray-800 hover:text-blueMenu"
                                >
                                    {item!.article.title || "بدون عنوان"}
                                </Link>
                                <span className="text-[12px] text-gray-400">
                                    {item!.article.status || "-"}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default ShowcaseArticles;
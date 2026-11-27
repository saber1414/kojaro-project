"use client";
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import { fetchShowcases, removeArticleFromShowcase } from "@/features/showcases/showcases";
import Link from "next/link";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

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
    showcaseId: string;
    onClose: () => void;
};

const SubsectionArticles = ({ articles, _id, onClose, showcaseId }: ShowcaseArticlesProps) => {
    const dispatch = useAppDispatch();
    const { isUpdating } = useAppSelector(state => state.showcases);

    const [list, setList] = useState<ShowcaseArticleItem[]>(articles || []);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const items = useMemo(() => {
        return (list || [])
            .map((item) => {
                const article =
                    typeof item.article === "object" && item.article !== null
                        ? item.article
                        : null;
                return article ? { order: item.order ?? 0, article } : null;
            })
            .filter(Boolean)
            .sort((a, b) => (a!.order ?? 0) - (b!.order ?? 0));
    }, [list]);

    const deleteArticleHandel = async (articleId: string) => {
        try {
            setDeletingId(articleId);
            await dispatch(removeArticleFromShowcase({
                showcaseId: showcaseId, 
                articleId,
                subsectionId: _id, 
            })).unwrap();
            await dispatch(fetchShowcases({}));
            setList((prev) =>
                prev.filter((item) => {
                    const id =
                        typeof item.article === "object"
                            ? item.article?._id
                            : item.article;
                    return id !== articleId;
                })
            );
            toast.success("مقاله از لیست حذف شد");
            setDeletingId(null);
        } catch (err: any) {
            toast.error(err || "مقاله حذف نشد")
            return;
        }
    };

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
                                    <button
                                        type="button"
                                        disabled={isUpdating || deletingId === item!.article._id}
                                        onClick={() => deleteArticleHandel(item!.article._id)}
                                        className="cursor-pointer mr-4">
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            width='16'
                                            height='16'
                                            fill='currentColor'
                                            className='bi bi-trash fill-red-500'
                                            viewBox='0 0 16 16'
                                        >
                                            <path d='M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z'></path>
                                            <path d='M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z'></path>
                                        </svg>
                                    </button>
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default SubsectionArticles;
import { fetchArticles } from '@/features/articles/articles';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { addArticleToShowcase, fetchShowcases } from '@/features/showcases/showcases';
import React, { FormEvent, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast';

type AddArticleProps = {
    _id: string;
    onClose: () => void;
};

const getArticleIdFromShowcaseItem = (item: any): string | null => {
    if (!item) return null;
    if (typeof item.article === "string") return item.article;
    if (item.article?._id) return item.article._id;
    return null;
};

const AddArticle = ({ _id, onClose }: AddArticleProps) => {
    const dispatch = useAppDispatch();
    const { articles, isLoading: articlesLoading } = useAppSelector(state => state.articles);
    const { showcases, isUpdating } = useAppSelector(state => state.showcases);

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    useEffect(() => {
        dispatch(fetchArticles({})).unwrap()
    }, [dispatch]);

    const showcaseItem = useMemo(() => {
        return showcases.find((showcase) => showcase._id === _id)
    }, [_id, showcases]);

    const filteredArticles = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return articles;

        return articles.filter((article) => {
            const title = (article.title || "").toLowerCase();
            const slug = (article.slug || "").toLowerCase();

            return title.includes(q) || slug.includes(q)
        });
    }, [articles, search]);

    const alreadyInListIds = useMemo(() => {
        const ids = (showcaseItem?.articles || [])
            .map(getArticleIdFromShowcaseItem)
            .filter(Boolean) as string[];
        return new Set(ids);
    }, [showcaseItem]);

    const toggleSelect = (articleId: string) => {
        if (alreadyInListIds.has(articleId)) return;

        setSelectedIds((prev) =>
            prev.includes(articleId)
                ? prev.filter((id) => id !== articleId)
                : [...prev, articleId]
        );
    };

    const shubmitFormHandel = async (e: FormEvent) => {
        e.preventDefault();
        if (selectedIds.length === 0) {
            toast.error("حداقل یک مقاله انتخاب کنید")
            return;
        };
        try {
            const reslut = await Promise.allSettled(
                selectedIds.map((articleId) =>
                    dispatch(addArticleToShowcase({ showcaseId: _id, articleId })).unwrap()
                )
            );
            const failed = reslut.filter((r) => r.status === "rejected").length;
            const ok = reslut.length - failed;
            if (ok > 0) {
                toast.success(`${ok} مقاله به لیست اضافه شد`);
                await dispatch(fetchShowcases({}));
                onClose();
            };
            if (failed > 0) {
                toast.error(`${failed} مورد اضافه نشد`);
            };
        } catch (err: any) {
            toast.error(err || "خطا در افزودن مقاله");
        };
    };

    const selectedLabel = selectedIds.length === 0 ? "مقاله را انتخاب کنید" : `${selectedIds.length} مقاله انتخاب شده`;

    return (
        <div
            onClick={onClose}
            className="fixed bg-overview z-20 top-0 right-0 left-0 bottom-0"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-[60%] p-4 bg-gray-50 dark:bg-dark2 mx-auto my-0 right-0 left-0 absolute top-[10%] flex flex-col"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className="block w-1 h-5 absolute right-0 bg-blueMenu"></span>
                        <span className="text-[14px]">افزودن مقاله به لیست</span>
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

                <form
                    onSubmit={shubmitFormHandel}
                    className="flex justify-between flex-wrap gap-y-4"
                >
                    <div className="w-full flex flex-col">
                        <label className="text-[14px] mb-4">
                            {showcaseItem?.title || "لیست"}
                        </label>

                        <button
                            type="button"
                            className="bg-white dark:bg-dark dark:border-gray-400 rounded-sm px-4 border h-12 border-gray-200 cursor-pointer relative text-start"
                            onClick={() => setIsOpen((prev) => !prev)}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-start block truncate text-[13px]">
                                    {selectedLabel}
                                </span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    className="size-4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                                    />
                                </svg>
                            </div>

                            <div
                                className={`${isOpen ? "block opacity-100" : "hidden opacity-0"
                                    } bg-white dark:bg-dark2 border z-20 border-gray-200 rounded-sm p-2 absolute right-0 left-0 top-[calc(100%+4px)] shadow-lg max-h-80 overflow-hidden`}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between border border-gray-200 rounded-sm px-4 bg-gray-100 dark:bg-dark2 dark:border-gray-400">
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                        className="h-10 w-full placeholder:text-[13px] bg-transparent outline-none text-[14px]"
                                        placeholder="جستوجوی مقاله"
                                    />
                                </div>

                                <div className="mt-2 border border-gray-200 p-1 text-[14px] max-h-48 overflow-y-auto">
                                    {articlesLoading ? (
                                        <p className="text-center text-[13px] text-gray-400 py-4">
                                            در حال بارگذاری...
                                        </p>
                                    ) : filteredArticles.length ? (
                                        filteredArticles.map((article) => {
                                            const alreadyInList = alreadyInListIds.has(article._id!);
                                            const isSelected = selectedIds.includes(article._id!);

                                            return (
                                                <div
                                                    key={article._id}
                                                    onClick={() => toggleSelect(article._id!)}
                                                    className={`mt-2 border p-1 text-[14px] flex items-center justify-between rounded-sm transition-all duration-200
                                                         ${alreadyInList
                                                            ? "bg-gray-100 dark:bg-dark2 dark:border-gray-400 border-gray-200 text-gray-400 cursor-not-allowed opacity-70"
                                                            : isSelected
                                                                ? "bg-green-50 border-green-400 cursor-pointer"
                                                                : "border-gray-200 hover:bg-gray-50 cursor-pointer dark:hover:bg-dark"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-x-2 pr-2">
                                                        <input
                                                            type="checkbox"
                                                            readOnly
                                                            checked={isSelected || alreadyInList}
                                                            disabled={alreadyInList}
                                                            className="w-4 h-4 accent-green-600 pointer-events-none"
                                                        />
                                                        <p
                                                            className={`h-8 flex items-center text-[13px] ${alreadyInList
                                                                ? "text-gray-400"
                                                                : isSelected
                                                                    ? "text-green-700 font-medium"
                                                                    : "text-gray-700 dark:text-white"
                                                                }`}
                                                        >
                                                            {article.title}
                                                            {alreadyInList ? " (قبلاً اضافه شده)" : ""}
                                                        </p>
                                                    </div>

                                                    {(isSelected || alreadyInList) && (
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="16"
                                                            height="16"
                                                            fill="currentColor"
                                                            className={`bi bi-check-lg ml-2 ${alreadyInList
                                                                ? "fill-gray-400"
                                                                : "fill-green-500"
                                                                }`}
                                                            viewBox="0 0 16 16"
                                                        >
                                                            <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"></path>
                                                        </svg>
                                                    )}
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <div className="border border-gray-100 h-30 mt-2 rounded-sm flex flex-col gap-y-4 items-center justify-center">
                                            <img
                                                className="w-15"
                                                alt=""
                                                src="/images/emptyImage01.png"
                                            />
                                            <p className="text-gray-icon text-[14px]">
                                                مقاله مورد نظر یافت نشد
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </button>
                    </div>

                    <div className="flex justify-end w-full">
                        <button
                            type="submit"
                            disabled={isUpdating || selectedIds.length === 0}
                            className="w-35 h-10 cursor-pointer rounded-sm text-white text-[14px] mt-10 bg-blueMenu flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isUpdating ? "در حال ذخیره..." : "ذخیره"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddArticle;
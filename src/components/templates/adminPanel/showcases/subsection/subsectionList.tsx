"use client";
import EmptyPage from "@/components/modules/AdminPanel/EmptyPage/EmptyPage";
import Search from "@/components/modules/AdminPanel/Search/Search";
import TableSkeleton from "@/components/modules/AdminPanel/TableSkeleton/TableSkeleton";
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import {
    deleteSubsection,
    fetchShowcase,
    fetchShowcases,
} from "@/features/showcases/showcases";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import DeleteModal from "@/components/modules/AdminPanel/DeleteModal/DeleteModal";
import AddSubsection from "./addSubsection";
import EditSubsection from "./editSubsection";
import AddArticleSubsection from "./addArticleSubsection";
import SubsectionArticles from "./subsectionArticles";

type SubsectionListProps = {
    showcaseId: string;
};

const SubsectionList = ({ showcaseId }: SubsectionListProps) => {
    const dispatch = useAppDispatch();
    const { isLoading, isUpdating, selectedShowcase, showcases } =
        useAppSelector((state) => state.showcases);

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [subsectionId, setSubsectionId] = useState<string | null>(null);
    const [showDelete, setShowDelete] = useState(false);
    const [showSubsection, setShowSubsection] = useState<boolean>(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showAddArticle, setShowAddArticle] = useState(false);
    const [articles, setArticles] = useState<any[]>([]);
    const [showArticlesCase, setShowArticlesCase] = useState(false)

    useEffect(() => {
        if (showcaseId) {
            dispatch(fetchShowcase({ param: showcaseId }));
        }
    }, [dispatch, showcaseId]);

    const showcase = useMemo(() => {
        if (selectedShowcase?._id === showcaseId) return selectedShowcase;
        return showcases.find((s) => s._id === showcaseId) || null;
    }, [selectedShowcase, showcases, showcaseId]);

    const subsections = useMemo(() => {
        const list = showcase?.subsections || [];
        const q = search.trim().toLowerCase();
        if (!q) return [...list].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        return list
            .filter((sub) => {
                const title = (sub.title || "").toLowerCase();
                const slug = (sub.slug || "").toLowerCase();
                return title.includes(q) || slug.includes(q);
            })
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }, [showcase, search]);

    const total = subsections.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(page, totalPages);
    const startItem = total === 0 ? 0 : (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, total);

    const paginated = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return subsections.slice(start, start + limit);
    }, [subsections, currentPage, limit]);

    const limitOptions = useMemo(() => {
        if (total <= 0) return [10];
        const base = [5, 10, 20, 50];
        const options = base.filter((n) => n < total);
        if (!options.includes(total)) options.push(total);
        return options.length ? options : [total];
    }, [total]);

    const getArticlesCount = (sub: any) => {
        if (sub.mode === "auto") return sub.limit ?? 0;
        return sub.articles?.length ?? 0;
    };

    const deleteHandel = async () => {
        if (!subsectionId) return;
        try {
            await dispatch(
                deleteSubsection({
                    showcaseId,
                    subsectionId,
                })
            ).unwrap();
            await dispatch(fetchShowcase({ param: showcaseId }));
            await dispatch(fetchShowcases({}));
            setShowDelete(false);
            setSubsectionId(null);
            toast.success("زیربخش حذف شد");
        } catch (err: any) {
            toast.error(err || "حذف انجام نشد");
        }
    };

    if (isLoading && !showcase) {
        return <TableSkeleton rows={5} />;
    };

    if (!showcase) {
        return <EmptyPage name="ویترین" text="ویترین‌ها" />;
    };

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-x-10">
                    <div>
                        <h3 className="text-[14px] font-IRANYekan-Bold">زیر لیست</h3>
                        <p className="text-[12px] text-gray-500 mt-1">{showcase.title}</p>
                    </div>
                    <Search
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />
                </div>
                <button
                    type="button"
                    onClick={() => setShowSubsection(true)}
                    className="w-34.25 h-8 cursor-pointer bg-green-1 text-white flex items-center justify-center text-[13px] rounded-sm"
                >
                    ایجاد زیر لیست +
                </button>
            </div>

            <div className="mt-6 text-[13px] text-gray-500">
                تعداد زیربخش‌ها:{" "}
                <span className="font-IRANYekan-Bold text-gray-800">{total}</span>
            </div>

            {paginated.length ? (
                <div className="mt-10 bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <h4 className="text-[14px] font-IRANYekan-Bold">زیر لیست‌ها</h4>
                        <div className="flex gap-x-2 text-[13px]">
                            <span className="text-green-1">
                                {startItem}-{endItem}
                            </span>
                            از
                            <span>{total}</span>
                        </div>
                    </div>

                    <span className="w-full h-px bg-gray-10 mt-5 block"></span>

                    <div className="mt-5">
                        <div className="grid grid-cols-[1fr_1fr_3fr_2fr_2fr_2fr_3fr] text-[14px] text-center bg-gray-100 rounded-lg py-4 mb-2">
                            <div></div>
                            <div>ردیف</div>
                            <div>عنوان</div>
                            <div>حالت</div>
                            <div>تعداد / حد</div>
                            <div>فعال</div>
                            <div>عملیات</div>
                        </div>

                        {paginated.map((sub, index) => (
                            <div
                                key={sub._id}
                                className="grid grid-cols-[1fr_1fr_3fr_2fr_2fr_2fr_3fr] text-center items-center bg-gray-50 rounded-lg py-4 mb-2"
                            >
                                <div className="flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.includes(sub._id)}
                                        onChange={() => {
                                            setSelectedIds((prev) =>
                                                prev.includes(sub._id)
                                                    ? prev.filter((id) => id !== sub._id)
                                                    : [...prev, sub._id]
                                            );
                                        }}
                                        className="w-4 h-4 rounded border-gray-300 accent-green-1 cursor-pointer"
                                    />
                                </div>
                                <div>{(currentPage - 1) * limit + index + 1}</div>
                                <div>
                                    <div className="text-[13px]">{sub.title}</div>
                                    <div className="text-[11px] text-gray-400" dir="ltr">
                                        {sub.slug}
                                    </div>
                                </div>
                                <div className="text-[12px]">
                                    {sub.mode === "auto"
                                        ? `خودکار (${sub.sortBy || "-"})`
                                        : "دستی"}
                                </div>
                                <div>{getArticlesCount(sub)}</div>
                                <div>
                                    <span
                                        className={`text-[12px] px-2 py-1 rounded ${sub.isActive !== false
                                            ? "bg-green-50 text-green-700"
                                            : "bg-gray-100 text-gray-500"
                                            }`}
                                    >
                                        {sub.isActive !== false ? "فعال" : "غیرفعال"}
                                    </span>
                                </div>
                                <div className="flex items-center justify-center gap-x-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowArticlesCase(true)
                                            setSubsectionId(sub._id)
                                            setArticles(sub.articles)
                                        }}
                                        className='cursor-pointer bg-green-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-green-200 transition-colors'>
                                        <svg
                                            width='16'
                                            height='16'
                                            fill='currentColor'
                                            className='bi bi-eye-fill fill-green-500'
                                            viewBox='0 0 16 16'
                                        >
                                            <path d='M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0'></path>
                                            <path d='M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7'></path>
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubsectionId(sub._id);
                                            setShowAddArticle(true);
                                        }}
                                        className='cursor-pointer bg-orange-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-orange-200 transition-colors'>
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            width='16'
                                            height='16'
                                            fill='currentColor'
                                            className='bi bi-file-text-fill fill-orange-500'
                                            viewBox='0 0 16 16'
                                        >
                                            <path d='M12 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M5 4h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1m-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5M5 8h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1m0 2h3a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1'></path>
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubsectionId(sub._id);
                                            setShowEdit(true);
                                        }}
                                        className='cursor-pointer bg-sky-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-sky-200 transition-colors'>
                                        <svg
                                            width='16'
                                            height='16'
                                            fill='none'
                                            viewBox='0 0 13 13'
                                        >
                                            <path
                                                fill='#1e88e5'
                                                stroke='#1e88e5'
                                                strokeLinecap='round'
                                                strokeLinejoin='round'
                                                d='M11.065 1.03a1.82 1.82 0 0 0-2.585.018L1.618 7.91a2 2 0 0 0-.524.918l-.58 2.267a.4.4 0 0 0 .486.487L3.268 11a2 2 0 0 0 .917-.523l6.863-6.862a1.817 1.817 0 0 0 .017-2.585'
                                            ></path>
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubsectionId(sub._id);
                                            setShowDelete(true);
                                        }}
                                        className="cursor-pointer bg-red-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-red-200 transition-colors"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            fill="currentColor"
                                            className="bi bi-trash-fill fill-red-500"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="flex items-center justify-between mt-5">
                            <div className="flex gap-x-2 text-[13px]">
                                <span className="text-green-1">
                                    {startItem}-{endItem}
                                </span>
                                از
                                <span>{total}</span>
                            </div>
                            <div className="flex items-center gap-x-6">
                                <div className="flex items-center gap-x-2">
                                    <button
                                        type="button"
                                        disabled={currentPage >= totalPages}
                                        onClick={() =>
                                            setPage((p) => Math.min(totalPages, p + 1))
                                        }
                                        className="cursor-pointer w-7 h-7 bg-gray-10 rounded-sm flex items-center justify-center disabled:opacity-40"
                                    >
                                        ‹
                                    </button>
                                    <button
                                        type="button"
                                        disabled={currentPage <= 1}
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        className="cursor-pointer w-7 h-7 bg-gray-10 rounded-sm flex items-center justify-center disabled:opacity-40"
                                    >
                                        ›
                                    </button>
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <span className="text-[13px]">تعداد ردیف:</span>
                                    <select
                                        value={limit}
                                        onChange={(e) => {
                                            setLimit(Number(e.target.value));
                                            setPage(1);
                                        }}
                                        className="w-13 h-7 rounded-sm text-[13px] font-IRANYekan-Bold bg-gray-10"
                                    >
                                        {limitOptions.map((opt) => (
                                            <option key={opt} value={opt}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <EmptyPage name="زیربخش" text="زیربخش‌ها" />
            )}
            {showDelete && (
                <DeleteModal
                    text="زیربخش"
                    closeBtn={() => setShowDelete(false)}
                    loading={isUpdating}
                    confirmBtn={deleteHandel}
                />
            )}
            {
                showSubsection && (
                    <AddSubsection
                        onClose={() => setShowSubsection(false)}
                        onSuccess={() => setShowSubsection(false)}
                        showcaseId={showcaseId}
                    />
                )
            }
            {showEdit && subsectionId && (
                <EditSubsection
                    showcaseId={showcaseId}
                    subsectionId={subsectionId}
                    onClose={() => {
                        setShowEdit(false);
                        setSubsectionId(null);
                    }}
                    onSuccess={() => {
                        setShowEdit(false);
                        setSubsectionId(null);
                    }}
                />
            )}
            {showAddArticle && subsectionId && (
                <AddArticleSubsection
                    showcaseId={showcaseId}
                    subsectionId={subsectionId}
                    onClose={() => {
                        setShowAddArticle(false);
                        setSubsectionId(null);
                    }}
                    onSuccess={() => {
                        setShowAddArticle(false);
                        setSubsectionId(null);
                    }}
                />
            )}
            {
                showArticlesCase && (
                    <SubsectionArticles
                        _id={subsectionId!}
                        showcaseId={showcaseId}  
                        articles={articles}
                        onClose={() => setShowArticlesCase(false)}
                    />
                )
            }
        </>
    );
};

export default SubsectionList;

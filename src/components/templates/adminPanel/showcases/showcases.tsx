"use client"
import EmptyPage from '@/components/modules/AdminPanel/EmptyPage/EmptyPage';
import Search from '@/components/modules/AdminPanel/Search/Search';
import TableSkeleton from '@/components/modules/AdminPanel/TableSkeleton/TableSkeleton';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { deleteShowcase, fetchShowcases } from '@/features/showcases/showcases';
import { useEffect, useMemo, useState } from 'react'
import CreateShowcase from './createShowcase';
import EditShowcase from './editShowcase';
import DeleteModal from '@/components/modules/AdminPanel/DeleteModal/DeleteModal';
import toast from 'react-hot-toast';
import ShowcaseArticles from './showcaseArticles';
import AddArticle from './addArticle';
import Link from 'next/link';

const ShowcasesList = () => {
    const dispatch = useAppDispatch();
    const { isLoading, isUpdating, showcases } = useAppSelector(state => state.showcases);

    const [search, setSearch] = useState<string>("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);
    const [showcaseId, setshowcaseId] = useState<string | null>(null);
    const [showCreateCses, setShowCreateCase] = useState<boolean>(false);
    const [showEditCase, setShowEditCase] = useState<boolean>(false);
    const [showDeleteCase, setShowDeleteCase] = useState<boolean>(false);
    const [showArticlesCase, setShowArticlesCase] = useState<boolean>(false);
    const [articles, setArticles] = useState<any[]>([]);
    const [articleshowcase, setArticleshowcase] = useState<boolean>(false);

    useEffect(() => {
        dispatch(fetchShowcases({}));
    }, [dispatch]);

    const allShowcases = useMemo(() => {
        const onlyShowCases = showcases;

        const q = search.trim().toLowerCase();
        if (!q) return onlyShowCases;

        return onlyShowCases.filter((showcase) => {
            const title = (showcase.title || "").toLowerCase();
            const slug = (showcase.slug || "").toLowerCase();

            return (title.includes(q) || slug.includes(q))
        });
    }, [showcases, search]);

    const total = allShowcases.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(page, totalPages);

    const startItem = total === 0 ? 0 : (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, total);

    const paginationShowcases = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return allShowcases.slice(start, start + limit)
    }, [currentPage, limit, allShowcases]);

    const goPrev = () => setPage((page) => Math.max(1, page - 1));
    const goNext = () => setPage((page) => Math.min(totalPages, page + 1));

    const limitOptions = useMemo(() => {
        const totalCount = allShowcases.length;

        if (totalCount <= 0) return [10];

        const base = [5, 10, 20, 50];

        const options = base.filter((n) => n < totalCount);
        if (!options.includes(totalCount)) options.push(totalCount)

        return options.length ? options : [totalCount];
    }, [allShowcases]);

    const handleLimitChange = (value: number) => {
        setLimit(value);
        setPage(1)
    };

    const deleteShowcasesHandel = async () => {
        try {
            await dispatch(deleteShowcase(showcaseId!)).unwrap();
            await dispatch(fetchShowcases({}))
            setShowDeleteCase(false)
            setshowcaseId(null);
            toast.success("لیست باموفقیت حذف شد")
        } catch (err: any) {
            toast.error(err)
            return
        }
    };

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-x-10">
                    <h3 className='text-[14px] font-IRANYekan-Bold'>لیست</h3>
                    <Search
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => setShowCreateCase(true)}
                    className='w-34.25 h-8 cursor-pointer bg-green-1 text-white flex items-center justify-center text-[13px] rounded-sm'>
                    ایجاد لیست +
                </button>
            </div>
            <div className="mt-10 flex items-center justify-between gap-x-2 xl:gap-x-4 flex-wrap lg:flex-none">
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='16'
                            height='16'
                            fill='currentColor'
                            className='bi bi-list-ul fill-fuchsia-500'
                            viewBox='0 0 16 16'
                        >
                            <path
                                fillRule='evenodd'
                                d='M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m-3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 4a1 1 0 1 0 0-2 1 1 0 0 0 0 2'
                            ></path>
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>لیست ها</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='16'
                            height='16'
                            fill='currentColor'
                            className='bi bi-person-lines-fill fill-orange-500'
                            viewBox='0 0 16 16'
                        >
                            <path d='M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5 6s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zM11 3.5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5m.5 2.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1zm2 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1z'></path>
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>جدید</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='16'
                            height='16'
                            fill='currentColor'
                            className='bi bi-list-stars fill-green-500'
                            viewBox='0 0 16 16'
                        >
                            <path
                                fillRule='evenodd'
                                d='M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5'
                            ></path>
                            <path d='M2.242 2.194a.27.27 0 0 1 .516 0l.162.53c.035.115.14.194.258.194h.551c.259 0 .37.333.164.493l-.468.363a.28.28 0 0 0-.094.3l.173.569c.078.256-.213.462-.423.3l-.417-.324a.27.27 0 0 0-.328 0l-.417.323c-.21.163-.5-.043-.423-.299l.173-.57a.28.28 0 0 0-.094-.299l-.468-.363c-.206-.16-.095-.493.164-.493h.55a.27.27 0 0 0 .259-.194zm0 4a.27.27 0 0 1 .516 0l.162.53c.035.115.14.194.258.194h.551c.259 0 .37.333.164.493l-.468.363a.28.28 0 0 0-.094.3l.173.569c.078.255-.213.462-.423.3l-.417-.324a.27.27 0 0 0-.328 0l-.417.323c-.21.163-.5-.043-.423-.299l.173-.57a.28.28 0 0 0-.094-.299l-.468-.363c-.206-.16-.095-.493.164-.493h.55a.27.27 0 0 0 .259-.194zm0 4a.27.27 0 0 1 .516 0l.162.53c.035.115.14.194.258.194h.551c.259 0 .37.333.164.493l-.468.363a.28.28 0 0 0-.094.3l.173.569c.078.255-.213.462-.423.3l-.417-.324a.27.27 0 0 0-.328 0l-.417.323c-.21.163-.5-.043-.423-.299l.173-.57a.28.28 0 0 0-.094-.299l-.468-.363c-.206-.16-.095-.493.164-.493h.55a.27.27 0 0 0 .259-.194z'></path>
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>پر بازدیدترین </span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='16'
                            height='16'
                            fill='currentColor'
                            className='bi bi-view-list fill-blue-500'
                            viewBox='0 0 16 16'
                        >
                            <path d='M3 4.5h10a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zM1 2a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 0 1h-13A.5.5 0 0 1 1 2m0 12a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 0 1h-13A.5.5 0 0 1 1 14'></path>
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>سایر</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
            </div>
            {
                paginationShowcases.length ? (
                    <div className="mt-10 bg-white dark:bg-dark p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-x-4">
                                <h4 className='text-[14px] font-IRANYekan-Bold'>لیست</h4>
                                <button
                                    type="button"
                                    className={`
                                    cursor-pointer h-8 px-4 transition-all ease-in rounded-sm bg-red-500 hover:bg-red-800 text-white  items-center justify-center text-[13px]
                                    ${selectedIds.length ? "flex" : "hidden"}
                                    `}>
                                    حذف انتخابی ها ({selectedIds.length})
                                </button>
                            </div>
                            <div className="flex gap-x-2 text-[13px]">
                                <span className='text-green-1'>{startItem}-{endItem}</span>
                                از
                                <span>{total}</span>
                            </div>
                        </div>
                        <span className="w-full h-px bg-gray-10 mt-5 block"></span>
                        <div className="mt-5">
                            <div className="grid grid-cols-[1fr_1fr_3fr_5fr_3fr_3fr] text-[14px] text-center bg-gray-100 dark:bg-dark2 rounded-lg py-4 mb-2">
                                <div className="flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        className='w-4 h-4 rounded border-gray-300 accent-green-1 cursor-pointer' />
                                </div>
                                <div>ردیف</div>
                                <div>عنوان لیست</div>
                                <div>قسمت مورد نظر</div>
                                <div>تعداد مقالات</div>
                                <div>وضعیت</div>
                            </div>
                            {
                                paginationShowcases.map((showcase, index) => (
                                    <div key={showcase._id} className="grid grid-cols-[1fr_1fr_3fr_5fr_3fr_3fr] text-center items-center bg-gray-50 dark:bg-dark2 rounded-lg py-4 mb-2">
                                        <div className="flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className='w-4 h-4 rounded border-gray-300 accent-green-1 cursor-pointer' />
                                        </div>
                                        <div>{index + 1}</div>
                                        <div>{showcase.title}</div>
                                        <div>{showcase.order}</div>
                                        <div>{showcase.articles.length}</div>
                                        <div className='flex items-center justify-center gap-x-2'>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setArticleshowcase(true)
                                                    setshowcaseId(showcase._id)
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
                                            <Link
                                                type="button"
                                                href={`/adminPanel/showcases/${showcase._id}/subsection-list`}
                                                className='cursor-pointer bg-fuchsia-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-fuchsia-200 transition-colors'>
                                                <svg
                                                    xmlns='http://www.w3.org/2000/svg'
                                                    width='16'
                                                    height='16'
                                                    fill='currentColor'
                                                    className='bi bi-hdd-network fill-fuchsia-500'
                                                    viewBox='0 0 16 16'
                                                >
                                                    <path d='M4.5 5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1M3 4.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0'></path>
                                                    <path d='M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H8.5v3a1.5 1.5 0 0 1 1.5 1.5h5.5a.5.5 0 0 1 0 1H10A1.5 1.5 0 0 1 8.5 14h-1A1.5 1.5 0 0 1 6 12.5H.5a.5.5 0 0 1 0-1H6A1.5 1.5 0 0 1 7.5 10V7H2a2 2 0 0 1-2-2zm1 0v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1m6 7.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5'></path>
                                                </svg>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowArticlesCase(true)
                                                    setshowcaseId(showcase._id)
                                                    setArticles(showcase.articles)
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
                                                    setShowEditCase(true)
                                                    setshowcaseId(showcase._id)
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
                                                    setShowDeleteCase(true);
                                                    setshowcaseId(showcase._id)
                                                }}
                                                className='cursor-pointer bg-red-100 w-8 h-8 rounded-md flex items-center justify-center hover:bg-red-200 transition-colors'>
                                                <svg
                                                    width='16'
                                                    height='16'
                                                    fill='currentColor'
                                                    className='bi bi-trash-fill fill-red-500'
                                                    viewBox='0 0 16 16'
                                                >
                                                    <path d='M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0'></path>
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                            <div className="flex items-center justify-between mt-5">
                                <div className="flex gap-x-2 text-[13px]">
                                    <span className='text-green-1'>{startItem}-{endItem}</span>
                                    از
                                    <span>{total}</span>
                                </div>
                                <div className="flex items-center gap-x-6">
                                    <div className="flex items-center gap-x-2">
                                        <button
                                            type="button"
                                            disabled={currentPage >= totalPages}
                                            onClick={goNext}
                                            className='cursor-pointer w-7 h-7 bg-gray-10 dark:bg-dark2 rounded-sm flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed'>
                                            <svg
                                                width='16'
                                                height='16'
                                                fill='currentColor'
                                                className='bi bi-arrow-right dark:fill-white'
                                                viewBox='0 0 16 16'
                                            >
                                                <path
                                                    fillRule='evenodd'
                                                    d='M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8'
                                                ></path>
                                            </svg>
                                        </button>
                                        <button
                                            type="button"
                                            disabled={currentPage <= 1}
                                            onClick={goPrev}
                                            className='cursor-pointer w-7 h-7 bg-gray-10 dark:bg-dark2 rounded-sm flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed'>
                                            <svg
                                                width='16'
                                                height='16'
                                                fill='currentColor'
                                                className='bi bi-arrow-left dark:fill-white'
                                                viewBox='0 0 16 16'
                                            >
                                                <path
                                                    fillRule='evenodd'
                                                    d='M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8'
                                                ></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-x-2">
                                        <span className='text-[13px]'>تعداد ردیف در هر صفحه:</span>
                                        <select
                                            value={limit}
                                            onChange={(e) => handleLimitChange(Number(e.target.value))}
                                            className='w-13 h-7 rounded-sm text-[13px] font-IRANYekan-Bold bg-gray-10 dark:bg-dark2'>
                                            {
                                                limitOptions.map((opt) => (
                                                    <option key={opt} value={opt}>{opt}</option>
                                                ))
                                            }
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : isLoading ? (
                    <TableSkeleton rows={5} />
                ) : (
                    <EmptyPage text='لیست های' name='لیست' />
                )
            }
            {
                showCreateCses && (
                    <CreateShowcase
                        onClose={() => setShowCreateCase(false)}
                    />
                )
            }
            {
                showEditCase && (
                    <EditShowcase
                        _id={showcaseId!}
                        onClose={() => setShowEditCase(false)}
                    />
                )
            }
            {
                showDeleteCase && (
                    <DeleteModal
                        text='لیست'
                        closeBtn={() => setShowDeleteCase(false)}
                        loading={isUpdating}
                        confirmBtn={deleteShowcasesHandel}
                    />
                )
            }
            {
                showArticlesCase && (
                    <ShowcaseArticles
                        _id={showcaseId!}
                        articles={articles}
                        onClose={() => setShowArticlesCase(false)}
                    />
                )
            }
            {
                articleshowcase && (
                    <AddArticle
                        _id={showcaseId!}
                        onClose={() => setArticleshowcase(false)}
                    />
                )
            }
        </>
    )
}

export default ShowcasesList;
"use client"
import Search from '@/components/modules/AdminPanel/Search/Search'
import { useEffect, useMemo, useState } from 'react'
import Reels from './Reels';
import UploadReel from './UploadReel';
import EditReel from './EditReel';
import DeleteModal from '@/components/modules/AdminPanel/DeleteModal/DeleteModal';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { deleteReels, fetchReels, deleteReel } from '@/features/reels/reels';
import TableSkeleton from '@/components/modules/AdminPanel/TableSkeleton/TableSkeleton';
import EmptyPage from '@/components/modules/AdminPanel/EmptyPage/EmptyPage';
import toast from 'react-hot-toast';
import { useReactionItems } from '@/hooks/useRecentCount';

const ReelsList = () => {
    const dispatch = useAppDispatch();
    const { isLoading, isUpdated, reels } = useAppSelector(state => state.reels)

    const [search, setSearch] = useState<string>("");
    const [showReel, setShowReel] = useState<boolean>(false);
    const [uploadReel, setUploadReel] = useState<boolean>(false);
    const [editReel, setEditReel] = useState<boolean>(false);
    const [deleteReelMe, setDeleteReelMe] = useState<boolean>(false);
    const [userReel, setUserReel] = useState<string | null>(null);
    const [reelId, setReelId] = useState<string | null>(null);
    const [page, setPage] = useState<number>(1);
    const [limit, setLimit] = useState<number>(10);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const newReelsCount = useReactionItems(reels, 7);

    useEffect(() => {
        dispatch(fetchReels()).unwrap()
    }, [dispatch])

    const allReels = useMemo(() => {
        const onlyReels = reels;

        if (!onlyReels) return [];

        const q = search.trim().toLowerCase();
        if (!q) return onlyReels;

        return onlyReels.filter((reel) => {
            const title = (reel.title || "").toLowerCase();

            return title.includes(q);
        })
    }, [reels, search]);

    const total = allReels.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(page, totalPages);

    const startItem = total === 0 ? 0 : (currentPage - 1) * limit + 1;
    const endItem = Math.min(currentPage * limit, total);

    const paginationReels = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return allReels.slice(start, start + limit)
    }, [allReels, currentPage, limit]);

    const limitOptions = useMemo(() => {
        const totalCount = allReels.length;

        if (totalCount <= 0) return [10];

        const base = [5, 10, 20, 50];
        const options = base.filter((n) => n < totalCount);

        if (!options.includes(totalCount)) options.push(totalCount);

        return options.length ? options : [totalCount]
    }, [allReels]);

    const handleLimitChange = (value: number) => {
        setLimit(value);
        setPage(1)
    };

    const goNext = () => setPage((page) => Math.max(1, page + 1));
    const goPrev = () => setPage((page) => Math.min(totalPages, page - 1));

    const pageIds = useMemo(() =>
        paginationReels.map((reel) => reel._id),
        [paginationReels]
    );

    const isAllPageSelected = pageIds.length > 0 && pageIds.every((_id) => selectedIds.includes(_id));
    const isSomePageSlected = pageIds.some((_id) => selectedIds.includes(_id) && !isAllPageSelected);

    const toggleSelectAllPage = () => {
        if (isAllPageSelected) {
            setSelectedIds((prev) => prev.filter((_id) => !pageIds.includes(_id)))
        } else {
            setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])))
        }
    };

    const toggleSelectedOne = (_id: string) => {
        setSelectedIds((prev) =>
            prev.includes(_id) ? prev.filter((x) => x !== _id) : [...prev, _id]
        )
    };

    const handleDeleteReels = async () => {
        if (selectedIds.length === 0) return;
        try {
            await dispatch(deleteReels(selectedIds)).unwrap();
            toast.success("ریلزهای انتخابی حذف شدند");
            setSelectedIds([]);
        } catch (err: any) {
            toast.error(typeof err === "string" ? err : "خطا در حذف");
        }
    };

    const deleteReelHandle = async () => {
        if (!reelId) return;
        try {
            await dispatch(deleteReel(reelId)).unwrap();
            toast.success("ریلز حذف شد");
            setDeleteReelMe(false);
            setReelId(null);
        } catch (err: any) {
            toast.error(typeof err === "string" ? err : "خطا در حذف");
        }
    };

    return (
        <>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-x-10">
                    <h3 className='text-[14px] font-IRANYekan-Bold'>لیست بنر</h3>
                    <Search
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <button
                    onClick={() => setUploadReel(true)}
                    className='w-34.25 h-8 cursor-pointer bg-green-1 text-white flex items-center justify-center text-[13px] rounded-sm'>
                    آپلود ریلز +
                </button>
            </div>
            <div className="mt-10 flex items-center justify-between gap-x-2 xl:gap-x-4 flex-wrap lg:flex-none">
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <svg width={"16"} height={"16"} fill={"currentColor"} className={"bi bi-camera-video fill-fuchsia-500"} viewBox={"0 0 16 16"}>
                            <path fillRule={"evenodd"} d={"M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"} />
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>کل ریلزها</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: {reels.length}</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <svg width={"16"} height={"16"} fill={"currentColor"} className={"bi bi-camera-reels fill-orange-500"} viewBox={"0 0 16 16"}>
                            <path d={"M6 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0M1 3a2 2 0 1 0 4 0 2 2 0 0 0-4 0"} />
                            <path d={"M9 6h.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 7.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 16H2a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm6 8.73V7.27l-3.5 1.555v4.35zM1 8v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1"} />
                            <path d={"M9 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6M7 3a2 2 0 1 1 4 0 2 2 0 0 1-4 0"} />
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>ریلز جدید</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: {newReelsCount}</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <svg width={"16"} height={"16"} fill={"currentColor"} className={"bi bi-person-video3 fill-green-500"} viewBox={"0 0 16 16"}>
                            <path d={"M14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 5.7c0 .8.8.8.8.8h6.4s.8 0 .8-.8-.8-3.2-4-3.2-4 2.4-4 3.2"} />
                            <path d={"M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h5.243c.122-.326.295-.668.526-1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7.81c.353.23.656.496.91.783Q16 12.312 16 12V4a2 2 0 0 0-2-2z"} />
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>ریلزهای برتر</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
                <div className="w-full sm:w-[49%] md:w-[49%] lg:w-[49%] xl:w-[23%] 2xl:w-[24%] mb-2 xl:mb-0 h-20 bg-white rounded-lg flex flex-row items-center justify-between px-2 dark:bg-dark">
                    <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                        <svg width={"16"} height={"16"} fill={"currentColor"} className={"bi bi-webcam-fill fill-blue-500"} viewBox={"0 0 16 16"}>
                            <path d={"M6.644 11.094a.5.5 0 0 1 .356-.15h2a.5.5 0 0 1 .356.15c.175.177.39.347.603.496a7 7 0 0 0 .752.456l.01.006h.003A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.224-.947l.002-.001.01-.006a4 4 0 0 0 .214-.116 8 8 0 0 0 .539-.34c.214-.15.428-.319.603-.496M7 6.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0"} />
                            <path d={"M2 3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm6 1.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4M12.5 7a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1"} />
                        </svg>
                    </div>
                    <div>
                        <span className='text-[14px] text-gray-icon font-IRANYekan-Bold'>سایر</span>
                        <p className='pt-2 text-[13px] font-IRANYekan-Bold'>تعداد: 0</p>
                    </div>
                </div>
            </div>
            {
                isLoading ? (
                    <TableSkeleton rows={6} />
                ) : paginationReels.length ? (
                    <div className="mt-10 bg-white dark:bg-dark p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-x-4">
                                <h4 className='text-[14px] font-IRANYekan-Bold'>کل ریلزها</h4>
                                <button
                                    type="button"
                                    onClick={handleDeleteReels}
                                    className={`
                                    cursor-pointer h-8 px-4 transition-all ease-in rounded-sm bg-red-500 hover:bg-red-800 text-white  items-center justify-center text-[13px]
                                    ${selectedIds.length > 0 ? "flex" : "hidden"}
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
                            <div className="grid grid-cols-[1fr_1fr_3fr_3fr_3fr_3fr] text-[14px] text-center bg-gray-100 dark:bg-dark2 rounded-lg py-4 mb-2">
                                <div className="flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        checked={isAllPageSelected}
                                        onChange={toggleSelectAllPage}
                                        ref={(el) => {
                                            if (el) el.indeterminate = isSomePageSlected
                                        }}
                                        className='w-4 h-4 rounded border-gray-300 accent-green-1 cursor-pointer' />
                                </div>
                                <div>ردیف</div>
                                <div>عنوان</div>
                                <div>نام آپلودر</div>
                                <div>ریلز</div>
                                <div>وضعیت</div>
                            </div>
                            {
                                paginationReels.map((reel, index) => (
                                    <div key={reel._id} className="grid grid-cols-[1fr_1fr_3fr_3fr_3fr_3fr] text-[14px] text-center items-center bg-gray-50 dark:bg-dark2 rounded-lg py-4 mb-2">
                                        <div className="flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(reel._id)}
                                                onChange={() => toggleSelectedOne(reel._id)}
                                                className='w-4 h-4 rounded accent-green-1 border-gray-300 cursor-pointer' />
                                        </div>
                                        <div>{index + 1}</div>
                                        <div>{reel.title}</div>
                                        <div>{reel.user?.fullname ?? reel.user?.username ?? "-"}</div>
                                        <div className="flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowReel(true)
                                                    setUserReel(reel?.reels!)
                                                }}
                                                className="cursor-pointer bg-green-1 w-1/2 h-8 rounded-md flex items-center justify-center gap-x-2">
                                                <svg width={"16"} height={"16"} fill={"currentColor"} className={"bi bi-fast-forward-circle fill-white"} viewBox={"0 0 16 16"}>
                                                    <path d={"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"} />
                                                    <path d={"M4.271 5.055a.5.5 0 0 1 .52.038L8 7.386V5.5a.5.5 0 0 1 .79-.407l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 8 10.5V8.614l-3.21 2.293A.5.5 0 0 1 4 10.5v-5a.5.5 0 0 1 .271-.445"} />
                                                </svg>
                                                <span className="text-[13px] text-white">مشاهده</span>
                                            </button>
                                        </div>
                                        <div className='flex items-center justify-center gap-x-2'>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditReel(true)
                                                    setReelId(reel._id)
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
                                                    setDeleteReelMe(true)
                                                    setReelId(reel._id)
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
                        </div>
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
                                        onClick={goNext}
                                        disabled={currentPage >= totalPages}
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
                                        onClick={goPrev}
                                        disabled={currentPage <= 1}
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
                ) : (
                    <EmptyPage
                        name='ریلز'
                        text='ریلزی'
                    />
                )
            }

            {
                uploadReel && (
                    <UploadReel
                        onClose={() => setUploadReel(false)}
                        onSuccess={() => setUploadReel(false)}
                    />
                )
            }
            {
                showReel && (
                    <Reels
                        reel={userReel!}
                        onClose={() => setShowReel(false)}
                    />
                )
            }
            {
                editReel && (
                    <EditReel
                        _id={reelId!}
                        onClose={() => setEditReel(false)}
                        onSuccess={() => setEditReel(false)}
                    />
                )
            }
            {
                deleteReelMe && (
                    <DeleteModal
                        confirmBtn={deleteReelHandle}
                        closeBtn={() => setDeleteReelMe(false)}
                        text='ریلز'
                        loading={isUpdated}
                    />
                )
            }
        </>
    )
}

export default ReelsList;
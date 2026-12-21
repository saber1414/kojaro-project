"use client"
import { useAppDispatch, useAppSelector } from '@/features/hooks'
import { useEffect, useRef, useState } from 'react'
import AdvertisementBox from '../Index/Advertisement/AdvertisementBox';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { fetchArticles } from '@/features/articles/articles';
import LatestPostsSkeleton from '@/components/modules/Skeleton/LatestPostsSkeleton';
import { formatDate } from '@/types/formatDate';
import Bookmark from '../Article/Bookmark';
import AlertLogin from '@/components/modules/AlertLogin/AlertLogin';

const PAGE_SIZE = 20;

const CategorySection = () => {
    const dispatch = useAppDispatch();
    const { articles, isLoading, pagination } = useAppSelector(state => state.articles);
    const { user } = useAppSelector(state => state.auth);

    const params = useParams();
    const slug = params?.slug as string | undefined;

    const [isBookmark, setIsBookmark] = useState(false);
    const [bookmarkArticleId, setBookmarkArticleId] = useState<string | null>(null);
    const [isLogin, setIsLogin] = useState<boolean>(false);

    const [accumulated, setAccumulated] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const lastSlugRef = useRef<string>("");

    useEffect(() => {
        if (lastSlugRef.current !== slug) {
            lastSlugRef.current = slug ?? "";
            setAccumulated([]);
            setPage(1);
            setHasMore(true);
        }
    }, [slug]);

    useEffect(() => {
        if (!slug) return;
        dispatch(fetchArticles({
            page,
            limit: PAGE_SIZE,
            categorySlug: slug,
        })).unwrap();
    }, [dispatch, slug, page]);

    useEffect(() => {
        if (isLoading) return;
        if (!articles.length && page > 1) return;

        setAccumulated((prev) => {
            const base = page === 1 ? [] : prev;
            const existingIds = new Set(base.map((a) => a._id));
            const newItems = articles
                .filter((a) => a.status === "published")
                .filter((a) => !existingIds.has(a._id));
            return [...base, ...newItems];
        });

        setHasMore(Boolean(pagination?.hasNextPage));
    }, [articles, isLoading, page, pagination]);

    useEffect(() => {
        document.body.style.overflow = isBookmark ? "hidden" : "auto";
        return () => { document.body.style.overflow = "auto" };
    }, [isBookmark]);

    const handleLoadMore = () => {
        if (isLoading || !hasMore) return;
        setPage((p) => p + 1);
    };

    const openBookmark = (_id: string) => {
        if (!user) {
            setIsLogin(true)
            return;
        }
        setIsBookmark(true);
        setBookmarkArticleId(_id)
    };

    const showFullSkeleton = isLoading && accumulated.length === 0;

    return (
        <div className='w-full pt-8 pb-2 px-8 container'>
            <div className="flex gap-x-4">
                <div className="lg:w-[50%] w-0 lg:basis-[50%] basis-0 lg:block hidden">
                    <AdvertisementBox />
                </div>
                <div className="lg:w-[50%] lg:basis-[50%] w-full basis-full">
                    {showFullSkeleton ? (
                        <LatestPostsSkeleton />
                    ) : accumulated.length === 0 ? (
                        <p className="mt-10 text-[13px] text-gray-400">
                            مقاله‌ای در این دسته یافت نشد
                        </p>
                    ) : (
                        accumulated.map((article) => (
                            <div key={article._id} className="border-b mt-10 border-gray-200 pb-4 pt-4 flex flex-col-reverse sm:flex-row gap-x-4 lg:justify-normal justify-between">
                                <div className="xl:w-137.5 lg:w-90 md:w-120 sm:w-90 w-full h-auto flex flex-col justify-between">
                                    <div>
                                        <Link href={`/article/${article.slug}`} className='font-IRANYekan-Bold xl:text-[18px] text-[15px] sm:pt-0 pt-5 block'>
                                            {article.title}
                                        </Link>
                                        <p className='text-[14px] text-gray-500 dark:text-white pt-3 font-IRANYekan-Light line-clamp-3'>{article.excerpt}</p>
                                    </div>
                                    <div className="flex items-center gap-x-4 pt-4 xl:pt-0">
                                        <div className='flex items-center gap-x-2'>
                                            <span className='text-gray-400 text-[13px] dark:text-white'>مطالعه {article.readingTime ?? "-"} دقیقه</span>
                                        </div>
                                        <div className='flex items-center gap-x-2'>
                                            <svg width="16" height="16" className="fill-gray-400 dark:fill-white" viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                                            <span className='text-gray-400 text-[13px] dark:text-white'>{formatDate(article.publishedAt)}</span>
                                        </div>
                                        <button
                                            onClick={() => openBookmark(article._id!)}
                                            type="button"
                                            className='flex items-center gap-x-2 cursor-pointer'
                                        >
                                            <svg width="16" className='fill-gray-400 dark:fill-white' height="16" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                                            <span className='text-gray-400 text-[13px] dark:text-white'>بوکمارک</span>
                                        </button>
                                    </div>
                                </div>
                                <Link href={`/article/${article.slug}`} className='sm:w-35 w-full sm:h-35 h-full'>
                                    <img src={article.coverImage || "/images/emptyImage.png"} className='w-[inherit] h-[inherit] rounded-lg object-cover' alt={article.title} />
                                </Link>
                            </div>
                        ))
                    )}
                    {hasMore && (
                        <button
                            type="button"
                            onClick={handleLoadMore}
                            disabled={isLoading}
                            className='cursor-pointer mt-10 flex items-center gap-x-2 font-IRANYekan-Bold disabled:cursor-none disabled:opacity-50'
                        >
                            <svg width="12" height="12" fill="#9696a0" className='fill-blueMenu' viewBox="0 0 256 256"><path d="M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z"></path></svg>
                            <span className='text-[13px]'>مشاهده مطالب بیشتر</span>
                        </button>
                    )}
                </div>
            </div>
            {isBookmark && bookmarkArticleId && (
                <Bookmark
                    onCancel={() => setIsBookmark(false)}
                    articleId={bookmarkArticleId}
                />
            )}
            {
                isLogin && (
                    <AlertLogin
                        onClose={() => setIsLogin(false)}

                    />
                )
            }
            {
                isLogin && (
                    <AlertLogin
                        onClose={() => setIsLogin(false)}

                    />
                )
            }
            <div onClick={() => setIsBookmark(false)} className={`fixed bg-overview top-0 right-0 left-0 bottom-0 z-30 ${isBookmark ? "block" : "hidden"}`}></div>
        </div>
    );
};

export default CategorySection;
"use client"
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import Bookmark from '../Article/Bookmark';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { useRouter, useSearchParams } from 'next/navigation';
import { fetchArticles } from '@/features/articles/articles';
import { formatDate } from '@/types/formatDate';
import AlertLogin from '@/components/modules/AlertLogin/AlertLogin';

const PAGE_SIZE = 10;

const SearchBox = () => {
    const dispath = useAppDispatch();
    const { articles, isLoading, pagination, errors } = useAppSelector(state => state.articles);
    const { user } = useAppSelector(state => state.auth);

    const router = useRouter();
    const searchParams = useSearchParams();

    const urlQury = searchParams.get("q")?.trim() ?? "";

    const [inputValue, setInputValue] = useState(urlQury);
    const [isBookmark, setIsBookmark] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [accumulated, setAccumulated] = useState<any[]>([]);
    const lastQueryRef = useRef<string>("");
    const [isLogin, setIsLogin] = useState<boolean>(false);
    const [articleId, setArticleId] = useState<string | null>(null);

    useEffect(() => {
        document.body.style.overflow = isBookmark ? "hidden" : "auto";
        return () => { document.body.style.overflow = "auto" };
    }, [isBookmark]);

    useEffect(() => {
        setInputValue(urlQury)
    }, [urlQury]);

    useEffect(() => {
        if (lastQueryRef.current !== urlQury) {
            lastQueryRef.current = urlQury;
            setAccumulated([]);
            setPage(1);
            setHasMore(true)
        }
    }, [urlQury])

    useEffect(() => {
        if (!urlQury) return;
        dispath(fetchArticles({
            page,
            limit: PAGE_SIZE,
            search: urlQury
        }))
    }, [dispath, page, urlQury]);

    useEffect(() => {
        if (isLoading) return
        if (!articles.length && page > 1) return;

        setAccumulated((prev) => {
            const base = page === 1 ? [] : prev;
            const existingIds = new Set(base.map((a) => a._id));
            const newItems = articles.filter((article) => !existingIds.has(article._id));

            return [...base, ...newItems]
        });

        setHasMore(pagination?.hasNextPage ?? articles.length === PAGE_SIZE)
    }, [isLoading, articles, page, pagination]);

    const total = pagination?.total ?? 0;
    const showResult = urlQury.length >= 2;

    const handleLoadMore = () => {
        setPage((page) => page + 1)
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const q = inputValue.trim();
        if (!q) return;

        router.push(`/search?q=${encodeURIComponent(q)}`)
    };

    const openBookmark = (_id: string) => {
        if (!user) {
            setIsLogin(true)
            return;
        }
        setIsBookmark(true);
        setArticleId(_id)
    };

    return (
        <div className='w-full pt-8 pb-2 xl:px-8 lg:px-4 px-2 container'>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                    <h4 className="font-IRANYekan-Bold">جستجو</h4>
                </div>
                <form onSubmit={handleSubmit} className="w-[80%] h-7.5 bg-white dark:bg-dark border border-gray-400 rounded-full flex items-center gap-x-4">
                    <button type="submit" className='w-7 h-7 cursor-pointer bg-gray-200 dark:bg-dark2 rounded-full flex items-center justify-center'>
                        <svg width="16" height="16" className='fill-gray-500 dark:fill-white' viewBox="0 0 256 256"><path d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"></path></svg>
                    </button>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className='text-[14px] placeholder:text-[14px] w-full h-full'
                        placeholder='جستوجو...' />
                </form>
            </div>
            {/* search results */}
            <div className="mt-15 2xl:mr-74 xl:mr-62 lg:mr-51 md:mr-39">
                {
                    !showResult ? (
                        <p className="text-[13px] text-gray-400">
                            عبارت جست‌وجو را وارد کنید (حداقل ۲ حرف)
                        </p>
                    ) : isLoading ? (
                        <p className="text-[13px] text-gray-400">در حال جست‌وجو...</p>
                    ) : errors ? (
                        <p className="text-[13px] text-red-500">{errors}</p>
                    ) : (
                        <>
                            <div className="flex items-center">
                                <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                                <h4 className="font-IRANYekan-Bold">{total} مطلب با عبارت {urlQury} یافت شد</h4>
                            </div>
                            {
                                articles.length === 0 ? (
                                    <p className="mt-5 text-[13px] text-gray-400">
                                        نتیجه‌ای یافت نشد
                                    </p>
                                ) : (
                                    <div className="mt-5">
                                        {
                                            accumulated.map((article) => (
                                                <div key={article._id} className="flex items-center gap-x-2 mb-2">
                                                    <Link href={`/article/${article.slug}`}>
                                                        <img src={article.coverImage} alt={article.title} className='w-18.75 h-12 rounded-md' />
                                                    </Link>
                                                    <div>
                                                        <Link href={`/article/${article.slug}`} className='text-[14px] font-IRANYekan-Bold'>{article.title}</Link>
                                                        <div className="flex items-center gap-x-4">
                                                            <div className="flex items-center mt-2">
                                                                <span className='text-[13px] text-gray-400'>{formatDate(article.publishedAt || article.createdAt)}</span>
                                                                <span className='pr-2 pl-2 block text-gray-400'>|</span>
                                                                <span className='text-[13px] text-gray-400'>
                                                                    مطالعه {article.readingTime ?? "-"} دقیقه
                                                                </span>
                                                            </div>
                                                            <button
                                                                onClick={() => openBookmark(article._id!)}
                                                                type="button"
                                                                className='cursor-pointer flex items-center gap-x-2 pr-4 mt-1.5'>
                                                                <svg xmlns="http://www.w3.org/2000/svg" className='fill-gray-400' width="16" height="16" fill="var(--grey-1)" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                                                                <span className='text-[13px] text-gray-400'>بوکمارک</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        }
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
                                )
                            }
                        </>
                    )
                }
            </div>
            {/* show bookmark */}
            {
                isBookmark && (
                    <Bookmark
                        onCancel={() => setIsBookmark(false)}
                        articleId={articleId}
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
    )
}

export default SearchBox;
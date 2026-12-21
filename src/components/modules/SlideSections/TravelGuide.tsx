"use client"
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import Link from 'next/link'
import { formatDate } from '@/types/formatDate';
import { useEffect, useMemo, useState } from 'react';
import { fetchArticles } from '@/features/articles/articles';
import Loading from '@/components/templates/Loading/Loading';
import Bookmark from '@/components/templates/Article/Bookmark';
import LatestPostsSkeleton from '../Skeleton/LatestPostsSkeleton';
import AlertLogin from '../AlertLogin/AlertLogin';

const TravelGuide = () => {
    const dispatch = useAppDispatch();
    const { isLoading, showcases } = useAppSelector(state => state.showcases);
    const { user } = useAppSelector(state => state.auth);

    const [isBookmark, setIsBookmark] = useState<boolean>(false);
    const [articleId, setArticleId] = useState<string | null>(null);
    const [isLogin, setIsLogin] = useState<boolean>(false);

    useEffect(() => {
        dispatch(fetchArticles({
            page: 1,
            limit: 10,
            categorySlug: "travel-guide"
        }))
    }, [dispatch]);

    const openBookmark = (_id: string) => {
        if (!user) {
            setIsLogin(true)
            return;
        }
        setIsBookmark(true);
        setArticleId(_id)
    };

    const travelGuideList = useMemo(() => {
        if (!showcases.length) return null;

        const found =
            showcases.find((showcase) => showcase.slug === "cafe-restaurant-and-local-cuisine") ??
            showcases.find((showcase) => showcase.title === "کافه رستوران و غذای محلی") ??
            null;

        const articles = [...(found?.articles || [])]
            .filter((item) => item.article && typeof item.article === "object")
            .sort((a, b) =>
                new Date((b.article.publishedAt ?? 0)).getTime() -
                new Date((a.article.publishedAt ?? 0)).getTime()
            )
            .slice(0, 10)
            .map((item) => item.article)

        return { ...found, articles }
    }, [showcases]);

    return (
        <div className='mt-10'>
            {
                isLoading ? (
                    <LatestPostsSkeleton />
                ) : (
                    travelGuideList?.articles.map((article) => (
                        <div key={article._id} className="border-b border-gray-200 pb-4 pt-4 flex flex-col-reverse sm:flex-row gap-x-4 lg:justify-normal justify-between">
                            <div className="xl:w-137.5 lg:w-90 md:w-120 sm:w-90 w-full h-auto flex flex-col justify-between">
                                <div>
                                    <Link href={`/article/${article.slug}`} className='font-IRANYekan-Bold xl:text-[18px] text-[15px] sm:pt-0 pt-5 block'>
                                        {article.title}
                                    </Link>
                                    <p className='text-[14px] text-gray-500 pt-3 font-IRANYekan-Light'>{article.excerpt}</p>
                                </div>
                                <div className="flex items-center gap-x-4 pt-4 xl:pt-0">
                                    <div className='flex items-center gap-x-2'>
                                        <span className='text-gray-400 text-[13px]'>مطالعه {article.readingTime} دقیقه</span>
                                    </div>
                                    <div className='flex items-center gap-x-2'>
                                        <svg width="16" height="16" className="fill-gray-400" viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                                        <span className='text-gray-400 text-[13px]'>{formatDate(article.publishedAt || article.createdAt)}</span>
                                    </div>
                                    <button
                                        onClick={() => openBookmark(article._id!)}
                                        type="button"
                                        className='flex items-center gap-x-2 cursor-pointer'>
                                        <svg width="16" className='fill-gray-400' height="16" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                                        <span className='text-gray-400 text-[13px]'>بوکمارک</span>
                                    </button>
                                </div>
                            </div>
                            <Link href={`/article/${article.slug}`} className='sm:w-35 w-full sm:h-35 h-full'>
                                <img src={article?.coverImage!} className='w-[inherit] h-[inherit] rounded-lg' alt={article.title} />
                            </Link>
                        </div>
                    ))
                )
            }
            <div className="mt-5">
                <Link href="/archive?category=travel-guide" className='flex items-center gap-x-2'>
                    <span className='text-[13px] font-IRANYekan-Bold'>مشاهده مطالب بیشتر</span>
                    <svg width="12" height="12" viewBox="0 0 256 256" className="fill-blueMenu"><path d="M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"></path></svg>
                </Link>
            </div>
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

export default TravelGuide
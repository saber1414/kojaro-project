import NewArticlesSkeleton from '@/components/modules/Skeleton/NewArticlesSkeleton';
import { fetchArticles } from '@/features/articles/articles';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import Link from 'next/link';
import { useEffect } from 'react';

const LatestContent = () => {
    const dispatch = useAppDispatch()
    const { isLoading, articles } = useAppSelector(state => state.articles);

    useEffect(() => {
        dispatch(fetchArticles({}))
    }, [dispatch]);

    return (
        <>
            <div className="mt-10">
                <div className="flex items-center gap-x-4">
                    <span className='block bg-blueMenu w-1 h-5 mt-1'></span>
                    <span className='font-IRANYekan-Bold'>جدید ترین مطالب</span>
                </div>
                <div className="mt-10">
                    {
                        isLoading ? (
                            <NewArticlesSkeleton />
                        ) : (
                            articles.slice(0, 5).map((article) => (
                                <Link key={article._id} href={`/article/${article.slug}`} className='flex gap-x-4 mb-2'>
                                    <img src={article.coverImage} className='lg:w-18 lg:h-12 w-[30%] rounded-md' alt={article.title} />
                                    <span className='text-[13px] font-IRANYekan-Bold'>{article.title}</span>
                                </Link>
                            ))
                        )
                    }
                </div>
            </div>
        </>
    )
}

export default LatestContent;
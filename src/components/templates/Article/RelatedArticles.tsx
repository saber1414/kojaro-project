import ArticleCardSkeleton from '@/components/modules/Skeleton/ArticleSkeleton';
import RelatedSkeleton from '@/components/modules/Skeleton/RelatedSkeleton';
import { useAppDispatch, useAppSelector } from '@/features/hooks'
import { fetchRelatedArticles } from '@/features/relatedArticles/relatedArticles';
import Link from 'next/link'
import React, { useEffect, useMemo } from 'react'

type RelatedArticlesProps = {
    slug: string;
}

const RelatedArticles = ({ slug }: RelatedArticlesProps) => {
    const dispatch = useAppDispatch();
    const { byArticleKey, isLoading: relatedArticleLoading } = useAppSelector(state => state.relatedArticles);

    useEffect(() => {
        if (!slug) return; 
        dispatch(fetchRelatedArticles({ param: slug, limit: 6 }))
    }, [dispatch, slug]);

    const relatedArticles = useMemo(() => {
        return byArticleKey[slug] ?? []
    }, [byArticleKey, slug]);

    return (
        <div className='mt-20 grid xl:grid-cols-3 lg:grid-cols-2 gap-4'>
            {
                relatedArticleLoading ? (
                    <RelatedSkeleton />
                ) : (
                    relatedArticles.length === 6 && (
                        relatedArticles.map((article) => (
                            <Link key={article._id} href={`/article/${slug}`} className='flex items-center gap-x-4'>
                                <img src={article.coverImage!} className='w-44 h-29.25 rounded-sm' alt={article.title} />
                                <div>
                                    <span className='font-IRANYekan-Bold'>{article.title}</span>
                                    <div className="flex items-center gap-x-2 mt-2">
                                        <svg width="16" height="16" className='fill-gray-500' viewBox="0 0 256 256" stroke="var(--primary-1)"><path d="M120,128a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm32-16a16,16,0,1,0,16,16A16,16,0,0,0,152,112Zm84,16A108,108,0,0,1,78.77,224.15L46.34,235A20,20,0,0,1,21,209.66l10.81-32.43A108,108,0,1,1,236,128Zm-24,0A84,84,0,1,0,55.27,170.06a12,12,0,0,1,1,9.81l-9.93,29.79,29.79-9.93a12.1,12.1,0,0,1,3.8-.62,12,12,0,0,1,6,1.62A84,84,0,0,0,212,128Z"></path></svg>
                                        <span className='text-[13px] text-gray-500'>0</span>
                                    </div>
                                </div>
                            </Link>
                        ))
                    )
                )
            }
        </div>
    )
}

export default RelatedArticles;
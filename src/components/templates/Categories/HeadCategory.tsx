'use client'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react';
import Bookmark from '../Article/Bookmark';
import { useParams } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { fetchArticles } from '@/features/articles/articles';
import { formatDate } from '@/types/formatDate';
import AlertLogin from '@/components/modules/AlertLogin/AlertLogin';

const HeadCategory = () => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const { articles } = useAppSelector(state => state.articles);
  const { user } = useAppSelector(state => state.auth);

  const [isBookmark, setIsBookmark] = useState<boolean>(false);
  const [isLogin, setIsLogin] = useState<boolean>(false);
  const [articleId, setArticleId] = useState<string | null>(null);

  const slug = params?.slug as string | undefined;

  useEffect(() => {
    if (isBookmark) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    };

    return () => { document.body.style.overflow = "auto" }
  }, [isBookmark]);

  useEffect(() => {
    if (!slug) return;
    dispatch(fetchArticles({
      page: 1,
      limit: 4,
      categorySlug: slug,
    }))
  }, [dispatch, slug]);

  const lastArticle = useMemo(() =>
    articles.filter((article) => article.status === "published").slice(0, 4),
    [articles]
  );

  const openBookmark = (_id: string) => {
    if (!user) {
      setIsLogin(true)
      return;
    }
    setIsBookmark(true);
    setArticleId(_id)
  };

  const [mainArticle, ...sideArticles] = lastArticle;

  return (
    <>
      <div className='w-full h-137.5 bg-dark lg:flex gap-x-2 hidden'>
        <div className="w-[40%] bg-[url('/images/headCategory.jpg')] inset-0 bg-cover bg-center bg-no-repeat relative">
          {mainArticle ? (
            <>
              <img
                src={mainArticle.coverImage || "/images/emptyImage.png"}
                alt={mainArticle.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <Link href={`/article/${mainArticle.slug}`} className='absolute right-2.5 top-[20%]'>
                <h3 className="text-2xl font-IRANYekan-Bold text-white line-clamp-3">
                  {mainArticle.title}
                </h3>
                <span className='bg-blueMenu w-41.25 h-9.5 rounded-full mt-5 flex items-center justify-center gap-x-2 text-[13px] font-IRANYekan-Bold text-white'>
                  مشاهده ادامه مطلب
                </span>
              </Link>
            </>
          ) : (
            <div className="absolute inset-0 bg-gray-700 animate-pulse" />
          )}
        </div>
        <div className="w-[60%] flex items-center justify-around gap-x-2 ml-2">
          {sideArticles.length > 0
            ? sideArticles.map((article) => (
              <div key={article._id} className="w-78 h-76">
                <Link href={`/article/${article.slug}`}>
                  <img
                    src={article.coverImage || "/images/emptyImage.png"}
                    className="w-full h-52 object-cover rounded-md"
                    alt={article.title}
                  />
                </Link>
                <div className='h-23.75 flex justify-between flex-col'>
                  <Link href={`/article/${article.slug}`} className='text-white py-4 block line-clamp-2'>
                    {article.title}
                  </Link>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-x-2">
                      <svg width="16" height="16" className='fill-white' viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                      <span className='text-white text-[13px]'>
                        {formatDate(article.publishedAt || article.createdAt)}
                      </span>
                    </div>
                    <button
                      onClick={() => openBookmark(article._id!)}
                      type="button"
                      className='flex items-center gap-x-2 cursor-pointer'
                    >
                      <svg width="16" height="16" className='fill-white' viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                      <span className='text-white text-[13px]'>بوکمارک</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
            : Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="w-78 h-76 animate-pulse">
                <div className="w-full h-52 bg-gray-700 rounded-md" />
                <div className="h-4 bg-gray-700 rounded mt-4 w-3/4" />
              </div>
            ))}

        </div>
      </div>
      {/* mobile */}
      <div className='block lg:hidden'>
        {mainArticle && (
          <div className="relative w-full">
            <Link href={`/article/${mainArticle.slug}`}>
              <img
                src={mainArticle.coverImage || "/images/emptyImage.png"}
                alt={mainArticle.title}
                className="w-full h-64 object-cover"
              />
              <span className='absolute bottom-4 right-[10%] font-IRANYekan-Bold text-[20px] text-white line-clamp-2'>
                {mainArticle.title}
              </span>
            </Link>
          </div>
        )}
        <div className="bg-black px-4 py-4">
          {sideArticles.map((article, index) => (
            <div key={article._id}>
              <Link href={`/article/${article.slug}`} className="block">
                <div className="flex justify-between gap-x-2">
                  <span className='text-white line-clamp-2'>{article.title}</span>
                  <img
                    src={article.coverImage || "/images/emptyImage.png"}
                    className='w-26 h-26 rounded-lg object-cover shrink-0'
                    alt={article.title}
                  />
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className='text-white text-[14px]'>
                    {formatDate(article.publishedAt)}
                  </span>
                  <button
                    type='button'
                    onClick={(e) => {
                      e.preventDefault();
                      setIsBookmark(true);
                    }}
                    className='text-white flex items-center gap-x-2'
                  >
                    <svg width="16" height="16" className='fill-white' viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                    <span className='text-white text-[14px]'>بوکمارک</span>
                  </button>
                </div>
              </Link>
              {index < sideArticles.length - 1 && (
                <span className='block w-full h-px bg-white my-4' />
              )}
            </div>
          ))}
        </div>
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
    </>
  )
};

export default HeadCategory;
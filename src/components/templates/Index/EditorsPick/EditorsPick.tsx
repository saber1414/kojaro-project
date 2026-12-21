"use client"
import Link from 'next/link'
import { Swiper, SwiperSlide, } from 'swiper/react'
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { useEffect, useMemo, useState } from 'react';
import { fetchShowcases } from '@/features/showcases/showcases';
import ArticleSkeleton from "@/components/modules/Skeleton/ArticleSkeleton"
import Bookmark from '../../Article/Bookmark';
import AlertLogin from '@/components/modules/AlertLogin/AlertLogin';

const formatDate = (date?: string | null) => {
  if (!date) return "-";
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date(date))
  } catch (err: any) {
    return "-"
  }
};

const EditorsPick = () => {
  const dispatch = useAppDispatch();
  const { showcases, isLoading } = useAppSelector(state => state.showcases);
  const { user } = useAppSelector(state => state.auth);

  const [isBookmark, setIsBookmark] = useState<boolean>(false);
  const [articleId, setArticleId] = useState<string | null>(null);
  const [isLogin, setIsLogin] = useState<boolean>(false);

  useEffect(() => {
    dispatch(fetchShowcases({}))
  }, [dispatch])

  const first = useMemo(() => {
    if (!showcases.length) return;

    return showcases.reduce((main, showcase) =>
      (showcase.order ?? Infinity) < (main.order ?? Infinity) ? showcase : main,
      showcases[0]);
  }, [showcases]);

  const openBookmark = (_id: string) => {
    if (!user) {
      setIsLogin(true)
      return;
    }
    setIsBookmark(true);
    setArticleId(_id)
  };

  return (
    <div className='w-full pt-8 pb-2 px-8 container'>
      <div className="flex items-center">
        <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
        <h4 className="font-IRANYekan-Bold">{first?.title}</h4>
      </div>
      <div className="mt-10 relative">
        <div className="mx-0 lg:mx-8">
          <Swiper
            className='mySwiper'
            spaceBetween={10}
            slidesPerView={4}
            modules={[Navigation]}
            navigation={{
              nextEl: ".next-btn",
              prevEl: ".prev-btn"
            }}
            loop={true}
            breakpoints={{
              300: {
                slidesPerView: 1
              },
              576: {
                slidesPerView: 2
              },
              768: {
                slidesPerView: 3
              },
              992: {
                slidesPerView: 3
              },
              1200: {
                slidesPerView: 4
              },
              1400: {
                slidesPerView: 4
              }
            }}
          >
            {
              isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <SwiperSlide key={`skeleton-${i}`}>
                    <ArticleSkeleton />
                  </SwiperSlide>
                ))
              ) : (
                first?.articles.map((showcase) => (
                  <SwiperSlide key={showcase.article._id}>
                    <div className='h-90 flex flex-col justify-between'>
                      <div>
                        <Link href={`/article/${showcase.article.slug}`}>
                          <img src={showcase.article?.coverImage!} alt="img" className='rounded-sm w-full' />
                        </Link>
                        <Link href={`/article/${showcase.article.slug}`} className='mt-4 block font-IRANYekan-Bold'>
                          {showcase.article.title}
                        </Link>
                      </div>
                      <div className="flex items-center gap-x-4">
                        <div className='flex items-center gap-x-2'>
                          <span className='text-[13px] text-gray-400'>
                            مطالعه {showcase.article.readingTime ?? "-"} دقیقه
                          </span>
                        </div>
                        <div className='flex items-center gap-x-2'>
                          <svg width="16" height="16" className="fill-gray-400" viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                          <span className='text-[13px] text-gray-400'>{formatDate(showcase.article.publishedAt || showcase.article.createdAt)}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => openBookmark(showcase.article._id!)}
                          className='flex items-center gap-x-2 cursor-pointer'>
                          <svg width="16" className='fill-gray-400' height="16" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                          <span className='text-gray-400 text-[13px]'>بوکمارک</span>
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))
              )
            }
          </Swiper>
        </div>
        <button type="button" className='cursor-pointer absolute right-0 top-0 h-full prev-btn hidden lg:block'>
          <svg width="16" className="dark:fill-white" height="16" viewBox="0 0 256 256"><path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"></path></svg>
        </button>
        <button type="button" className='cursor-pointer absolute left-0 top-0 h-full next-btn hidden lg:block'>
          <svg width="16" className="dark:fill-white" height="16" viewBox="0 0 256 256"><path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"></path></svg>
        </button>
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

export default EditorsPick;
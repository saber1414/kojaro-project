"use client"
import { useAppSelector } from '@/features/hooks'
import Link from 'next/link'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { getRandomList } from '@/utils/randomList';
import { formatDate } from '@/types/formatDate';
import { useState } from 'react'
import Bookmark from '@/components/templates/Article/Bookmark'
import AlertLogin from '../AlertLogin/AlertLogin'

const MostDiscussed = () => {
    const { articles } = useAppSelector(state => state.articles);
    const { user } = useAppSelector(state => state.auth);

    const [isBookmark, setIsBookmark] = useState<boolean>(false);
    const [articleId, setArticleId] = useState<string | null>(null);
    const [isLogin, setIsLogin] = useState<boolean>(false);

    const openBookmark = (_id: string) => {
        if (!user) {
            setIsLogin(true)
            return;
        }
        setIsBookmark(true);
        setArticleId(_id)
    };

    return (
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
                        getRandomList(articles, 5).map((article) => (
                            <SwiperSlide key={article._id}>
                                <div className='h-90 flex flex-col justify-between'>
                                    <div>
                                        <Link href={`/article/${article.slug}`}>
                                            <img src={article?.coverImage!} alt="img" className='rounded-sm w-full' />
                                        </Link>
                                        <Link href={`/article/${article.slug}`} className='mt-4 block font-IRANYekan-Bold'>
                                            {article.title}
                                        </Link>
                                    </div>
                                    <div className="flex items-center gap-x-4">
                                        <div className='flex items-center gap-x-2'>
                                            <span className='text-[13px] text-gray-400 dark:text-white'>
                                                مطالعه {article.readingTime ?? "-"} دقیقه
                                            </span>
                                        </div>
                                        <div className='flex items-center gap-x-2'>
                                            <svg width="16" height="16" className="fill-gray-400 dark:fill-white" viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                                            <span className='text-[13px] text-gray-400 dark:text-white'>{formatDate(article.publishedAt || article.createdAt)}</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => openBookmark(article._id!)}
                                            className='flex items-center gap-x-2 cursor-pointer'>
                                            <svg width="16" className='fill-gray-400 dark:fill-white' height="16" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                                            <span className='text-gray-400 dark:text-white text-[13px]'>بوکمارک</span>
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
            <button type="button" className='cursor-pointer absolute right-0 top-0 h-full prev-btn hidden lg:block'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256"><path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"></path></svg>
            </button>
            <button type="button" className='cursor-pointer absolute left-0 top-0 h-full next-btn hidden lg:block'>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 256 256"><path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"></path></svg>
            </button>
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

export default MostDiscussed;
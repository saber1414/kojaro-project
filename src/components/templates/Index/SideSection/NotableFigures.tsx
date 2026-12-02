"use client"
import Link from 'next/link'
import { Swiper, SwiperSlide, } from 'swiper/react'
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { useAppSelector } from '@/features/hooks';
import { formatDate } from '@/types/formatDate';
import { useMemo } from 'react';
import ArticleSkeleton from "@/components/modules/Skeleton/ArticleSkeleton";
import BoxSkeleton from '@/components/modules/Skeleton/BoxSkeleton';

const NotableFigures = () => {
    const { isLoading, showcases } = useAppSelector(state => state.showcases);

    const notableFigures = useMemo(() => {
        if (!showcases.length) return null;

        const found =
            showcases.find((showcase) => showcase.slug === "notable-figures") ??
            showcases.find((showcase) => showcase.title === "مشاهیر") ??
            null;

        const articles = [...(found?.articles || [])]
            .filter((item) => item.article && typeof item.article === "object")
            .map((item) => item.article)
            .sort((a, b) =>
                new Date(b.publishedAt ?? 0).getTime() -
                new Date(a.publishedAt ?? 0).getTime()
            )

        return { ...found, articles }
    }, [showcases]);

    return (
        <div className="lg:container">
            <div className='mt-10'>
                <div className="flex items-center">
                    <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                    <h4 className="font-IRANYekan-Bold">{notableFigures?.title}</h4>
                </div>
                <div className="mt-10 relative">
                    <div className="mx-0 lg:mx-8 flex items-center gap-x-4">
                        <Swiper
                            className='mySwiper'
                            spaceBetween={10}
                            slidesPerView={2}
                            modules={[Navigation]}
                            navigation={{
                                nextEl: ".notableFigures-nextBtn",
                                prevEl: ".notableFigures-prevBtn",
                                disabledClass: 'swiper-button-disabled'
                            }}
                            breakpoints={{
                                992: {
                                    slidesPerView: 1
                                },
                                1200: {
                                    slidesPerView: 1
                                },
                                1400: {
                                    slidesPerView: 2
                                }
                            }}
                        >
                            {
                                isLoading ? (
                                    <BoxSkeleton />
                                ) : (
                                    notableFigures?.articles.map((item) => (
                                        <SwiperSlide key={item._id}>
                                            <div className={`h-52 px-4 rounded-md relative overflow-hidden bg-no-repeat bg-cover`}
                                                style={{ backgroundImage: `url(${item.coverImage})` }}
                                            >
                                                <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent'></div>
                                                <div className="flex flex-col items-center justify-between h-[inherit] relative">
                                                    <Link href="#" className='text-white font-IRANYekan-Bold pt-10 block'>
                                                        {item.title}
                                                    </Link>
                                                    <div className="flex items-center justify-between pb-4 w-full">
                                                        <div className="flex items-center gap-x-2">
                                                            <svg width="12" height="12" className='fill-white' viewBox="0 0 256 256"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H157l19.52,19.51a12,12,0,0,1-17,17l-40-40A12,12,0,0,1,128,116h56A12,12,0,0,1,196,128Z"></path></svg>
                                                            <span className='text-[13px] text-white'>مطالعه {item.readingTime}</span>
                                                        </div>
                                                        <div className="flex items-center gap-x-2">
                                                            <svg width="12" height="12" fill="var(--white)" viewBox="0 0 256 256" className="[&amp;&gt;*]:stroke-white fill-white"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                                                            <span className='text-[13px] text-white'>{formatDate(item.publishedAt || item.createdAt)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))
                                )
                            }
                        </Swiper>
                    </div>
                    <button type="button" className='cursor-pointer absolute right-0 top-0 h-full notableFigures-prevBtn hidden lg:block'>
                        <svg className='' width="16" height="16" viewBox="0 0 256 256"><path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"></path></svg>
                    </button>
                    <button type="button" className='cursor-pointer absolute left-0 top-0 h-full notableFigures-nextBtn hidden lg:block'>
                        <svg className='' width="16" height="16" viewBox="0 0 256 256"><path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"></path></svg>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default NotableFigures;
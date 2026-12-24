"use client"
import { Swiper, SwiperSlide, } from 'swiper/react'
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import { useEffect, useState } from 'react';
import VideoPlayer from '@/components/modules/VideoPlayer/VideoPlayer';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { fetchReels } from '@/features/reels/reels';

const KojaroVideos = () => {
    const dispatch = useAppDispatch();
    const { reels } = useAppSelector(state => state.reels);

    const [showVideo, setShowVideo] = useState<boolean>(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const playVideoHandle = (index: number) => {
        setActiveIndex(index);
        setShowVideo(true);
    };

    useEffect(() => {
        document.body.style.overflow = showVideo ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [showVideo]);

    useEffect(() => {
        dispatch(fetchReels());
    }, [dispatch]);

    return (
        <>
            <div className='w-full pt-8 pb-2 px-8 container'>
                <div className="flex items-center">
                    <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                    <h4 className="font-IRANYekan-Bold">ویدیوهای کجارو 📽️</h4>
                </div>
                <div className="mt-10 relative">
                    <div className="mx-0 lg:mx-8">
                        <Swiper
                            className='mySwiper'
                            spaceBetween={10}
                            slidesPerView={8}
                            loop={true}
                            modules={[Navigation]}
                            navigation={{
                                nextEl: ".video-next-btn",
                                prevEl: ".video-prev-btn"
                            }}
                            breakpoints={{
                                300: {
                                    slidesPerView: 2
                                },
                                567: {
                                    slidesPerView: 4
                                },
                                768: {
                                    slidesPerView: 5
                                },
                                992: {
                                    slidesPerView: 6
                                },
                                1200: {
                                    slidesPerView: 7
                                },
                                1400: {
                                    slidesPerView: 8
                                }
                            }}
                        >
                            {
                                reels.map((reel,index) => (
                                    <SwiperSlide key={reel._id}>
                                        <div onClick={() => playVideoHandle(index)} className=" h-61.75 rounded-sm block bg-cover bg-no-repeat relative cursor-pointer"
                                            style={{ backgroundImage: `url(${reel.poster})` }}
                                        >
                                            <div className="absolute top-2.5 right-2.5">
                                                <svg viewBox="0 0 16 16" className='fill-white' width="24" height="24"><path d="M8 0C3.589 0 0 3.589 0 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm2.841 8.284-4.333 2.667a.336.336 0 0 1-.337.007.334.334 0 0 1-.171-.291V5.334a.334.334 0 0 1 .508-.284l4.334 2.666a.333.333 0 0 1 0 .568z" fillRule="nonzero"></path></svg>
                                            </div>
                                            <div className="absolute bottom-2.5 right-2.5">
                                                <span className='text-[12px] text-white font-IRANYekan-Bold'>
                                                    {reel.title}
                                                </span>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))
                            }
                        </Swiper>
                    </div>
                    <button type="button" className='cursor-pointer absolute right-0 top-0 h-full video-next-btn hidden lg:block'>
                        <svg className="dark:fill-white" width="16" height="16" viewBox="0 0 256 256"><path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"></path></svg>
                    </button>
                    <button type="button" className='cursor-pointer absolute left-0 top-0 h-full video-prev-btn hidden lg:block'>
                        <svg className="dark:fill-white" width="16" height="16" viewBox="0 0 256 256"><path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"></path></svg>
                    </button>
                </div>
            </div>
            {
                showVideo &&
                <VideoPlayer
                    closeVideo={() => setShowVideo(false)}
                    shortVideo={reels}
                    initialIndex={activeIndex}
                />
            }
        </>
    )
}

export default KojaroVideos;
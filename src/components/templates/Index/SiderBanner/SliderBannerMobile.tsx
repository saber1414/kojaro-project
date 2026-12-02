"use client"
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { useAppSelector } from '@/features/hooks';
import Loading from '../../Loading/Loading';

const SliderBannerMobile = () => {
    const { banners, isLoading } = useAppSelector(state => state.banners);

    return (
        <div className='block lg:hidden mt-5 mx-4'>
            <Swiper
                modules={[Autoplay]}
                autoplay={{
                    delay: 10000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                }}
                loop={true}
                slidesPerView={3}
                spaceBetween={10}
                breakpoints={{
                    300: {
                        slidesPerView: 1
                    },
                    465: {
                        slidesPerView: 1,
                        spaceBetween: 5
                    },
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 10
                    },
                    700: {
                        slidesPerView: 2,
                        spaceBetween: 10,
                    },
                    900: {
                        slidesPerView: 3,
                        spaceBetween: 10,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 10,
                    },
                }}
            >
                {
                    isLoading ? (
                        <Loading />
                    ) : (
                        banners.map((banner) => (
                            <SwiperSlide key={banner._id}>
                                <Link
                                    href="#"
                                    className='h-60 bg-cover bg-center bg-no-repeat relative block rounded-sm'
                                    style={{
                                        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.12), transparent 40%, transparent 60%, rgba(0,0,0,0.2)), url(${banner?.image})`
                                    }}
                                >
                                    <p className='text-white absolute bottom-4 left-4 right-4 z-10 text-center font-IRANYekan-Bold'>
                                        {banner.title}
                                    </p>
                                </Link>
                            </SwiperSlide>
                        ))
                    )
                }
            </Swiper>
        </div>
    )
}

export default SliderBannerMobile;
"use client"
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { fetchBanners } from '@/features/banners/banners';

const SliderBanner = () => {
  const dispath = useAppDispatch();
  const { banners, isLoading } = useAppSelector(state => state.banners);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const swiperInstance = useRef<any>(null);
  const isTransitioning = useRef<boolean>(false);

  const startProgress = () => {
    if (isTransitioning.current) return;
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    };
    setProgress(0);
    progressInterval.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval.current!);
          return 100;
        }
        return prev + 2;
      });
    }, 600);
  };

  const handleSlideChange = (swiper: any) => {
    setActiveIndex(swiper.realIndex);
    startProgress()
  };

  const goToSlide = (index: number) => {
    if (!swiperInstance.current) return;
    if (index === activeIndex) return;
    isTransitioning.current = true;
    swiperInstance.current.slideTo(index);

    setTimeout(() => {
      isTransitioning.current = false;
      startProgress()
    }, 800);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      startProgress()
    }, 100);

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
      clearTimeout(timer)
    }
  }, []);

  useEffect(() => {
    dispath(fetchBanners())
  }, [dispath]);

  return (
    <section className='w-full h-165 relative overflow-hidden hidden lg:block'>
      <div
        className='absolute inset-0 bg-cover bg-center bg-no-repeat blur-lg scale-105 transition-all duration-1000 ease-in-out'
        style={{ backgroundImage: `url(${banners[activeIndex]?.image})` }}
      ></div>
      <div className='absolute inset-0 bg-linear-to-b from-black/12 via-transparent to-black/20 z-0'></div>
      <div className='relative z-10 container px-4 h-full'>
        <Swiper
          onSwiper={(swiper) => {
            swiperInstance.current = swiper;
          }}
          modules={[Autoplay, EffectFade]}
          autoplay={{
            delay: 30000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          speed={800}
          loop={true}
          onSlideChange={handleSlideChange}
          onSlideChangeTransitionStart={() => {
            isTransitioning.current = true;
          }}
          onSlideChangeTransitionEnd={() => {
            isTransitioning.current = false;
            startProgress();
          }}
        >
          {
            banners.map((banner) => (
              <SwiperSlide key={banner._id}>
                <div className="flex items-center gap-x-6 px-4 mx-auto mt-30">
                  <Link href={banner.link}>
                    <img src={banner?.image} alt={banner.title} className='rounded-sm w-150' />
                  </Link>
                  <div className="flex flex-col gap-y-4">
                    <Link href={banner.link}>
                      <span className='text-3xl text-white font-IRANYekan-Bold leading-normal'>{banner.title}</span>
                    </Link>
                    <Link href={banner.link} className='flex items-center justify-center gap-x-4 font-IRANYekan-Bold bg-blueMenu text-white h-9.5 w-41.25 rounded-lg'>
                      <span className='text-[13px]'>مشاهده ادامه مطلب</span>
                      <svg width="16" height="16" fill="var(--grey-1)" viewBox="0 0 256 256" className="fill-white"><path d="M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"></path></svg>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>
        <div className="mt-8 pr-3 pb-8 relative z-30">
          <div className="flex gap-x-6 md:gap-x-8">
            {banners.map((banner, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={banner._id}
                  onClick={() => goToSlide(index)}
                  className={`flex-1 flex flex-col gap-y-3 cursor-pointer group transition-all ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                    }`}
                >
                  <span className={`text-[14px] font-IRANYekan-Bold transition-colors truncate ${isActive ? 'text-white' : 'text-white/70 group-hover:text-white'
                    }`}>
                    {banner.title}
                  </span>

                  <div className="h-1 bg-gray-400/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-100 ease-linear"
                      style={{
                        width: isActive ? `${progress}%` : '0%',
                        transitionDuration: '100ms'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SliderBanner;
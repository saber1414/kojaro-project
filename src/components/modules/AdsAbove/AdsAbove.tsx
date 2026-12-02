"use client"
import { fetchAds } from '@/features/advertisement/advertisement'
import { useAppDispatch, useAppSelector } from '@/features/hooks'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const AdsAbove = () => {
    const dispatch = useAppDispatch();
    const { advertisement, isLoading } = useAppSelector(state => state.advertisement);

    const [showAdsAbove, setShowAdsAbove] = useState<boolean>(true);

    useEffect(() => {
        dispatch(fetchAds({ isActive: true }))
    }, [dispatch]);

    return (
        isLoading ? (
            <div className="w-full h-47.75 xl:h-[190.5px] relative overflow-hidden bg-gray-200 animate-pulse">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/40 to-transparent" />
            </div>
        ) : (
            advertisement.map((ads) => (
                ads.isActive && (
                    ads.position === "header" && (
                        <div key={ads._id} className={`w-full h-47.75 relative ${showAdsAbove ? "block lg:block" : "hidden"}`}>
                            <Link href={ads.link!} target='_blank' rel="noopener noreferrer">
                                <img src={ads.image} className='h-47.75 xl:h-[190.5px] w-full' alt="adsAbove" />
                            </Link>
                            <button
                                type="button"
                                className='cursor-pointer w-5 h-5 bg-white2 absolute top-0 left-0 flex items-center justify-center'
                                onClick={() => setShowAdsAbove(false)}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="var(--white)" viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                            </button>
                        </div>
                    )
                )
            ))
        )
    )
}

export default AdsAbove;
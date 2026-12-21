"use client"
import { useAppSelector } from '@/features/hooks'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import Loading from '../../Loading/Loading'

type AdvertisementBoxProps = {
    limit?: number
};

const AdvertisementBox = ({ limit }: AdvertisementBoxProps) => {
    const { advertisement, isLoading } = useAppSelector(state => state.advertisement);

    const [close, setClose] = useState<boolean>(true);

    const closeAdvertisementHandle = () => {
        setClose(false)
    };

    const advertisementList = useMemo(() => {
        return advertisement.filter((ads) => ads.position === "sidebar");
    }, [advertisement]);

    const visibleAds = useMemo(() => {
        if(!limit || limit < 0) return advertisementList;
        return advertisementList.slice(0,limit)
    }, [advertisementList, limit]);

    return (
        advertisementList.length && (
            <div className={`mt-10 sticky top-41.5 ${close ? "block" : "hidden"}`}>
                <div className="flex items-center gap-x-2">
                    <button type="button" onClick={closeAdvertisementHandle} className='cursor-pointer'>
                        <svg width="16" height="16" className='fill-gray-500' viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                    </button>
                    <span className='text-[13px] text-gray-500 dark:text-white'>تبلیغات</span>
                    <span className='block h-px w-full bg-gray-200'></span>
                </div>
                {
                    isLoading ? (
                        <Loading />
                    ) : (
                        <div className="flex items-center justify-between gap-4 mt-2 flex-wrap">
                            {
                                visibleAds.map((ads) => (
                                    <Link key={ads._id} title={ads.title} href={ads.link!} target='_blank' className='sm:w-[48%] w-full h-62.5 bg-red-100 block'>
                                        <img src={ads.image} className=' w-full h-full rounded-md' alt={ads.title} />
                                    </Link>
                                ))
                            }
                        </div>
                    )
                }
            </div>
        )
    )
}

export default AdvertisementBox;
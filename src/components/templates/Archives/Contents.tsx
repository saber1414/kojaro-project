import Link from 'next/link'
import React from 'react'

const Contents = () => {
    return (
        <div className=''>
            <div className="border-b border-gray-200 pb-4 pt-4 flex sm:flex-row gap-x-4 lg:justify-normal justify-between">
                <Link href="" className='sm:w-35 w-full sm:h-35 h-full'>
                    <img src="/images/image01.jpg" className='w-[inherit] h-[inherit] rounded-lg' alt="article" />
                </Link>
                <div className="xl:w-137.5 lg:w-90 md:w-120 sm:w-90 w-full h-auto flex flex-col justify-between">
                    <div>
                        <Link href="" className='font-IRANYekan-Bold xl:text-[18px] text-[15px] sm:pt-0 pt-5 block'>
                            استانبول در پاییز؛ بهترین فصل برای گردش و خرید
                        </Link>
                        <p className='text-[14px] text-gray-500 pt-3 font-IRANYekan-Light'>
                            پاییز با حال‌وهوای بی‌نظیر و آب‌وهوای دلپذیر خود، یکی از بهترین فصل‌ها برای سفر به استانبول و تجربه چهره واقعی این شهر تاریخی و خرید است.
                        </p>
                    </div>
                    <div className="flex items-center gap-x-4 pt-4 xl:pt-0">
                        <div className='flex items-center gap-x-2'>
                            <span className='text-gray-400 text-[13px]'>مطالعه 10 دقیقه</span>
                        </div>
                        <div className='flex items-center gap-x-2'>
                            <svg width="16" height="16" className="fill-gray-400" viewBox="0 0 256 256"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                            <span className='text-gray-400 text-[13px]'>1403/10/10</span>
                        </div>
                        <button
                            type="button"
                            className='flex items-center gap-x-2 cursor-pointer'>
                            <svg width="16" className='fill-gray-400' height="16" viewBox="0 0 256 256"><path d="M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z"></path></svg>
                            <span className='text-gray-400 text-[13px]'>بوکمارک</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contents;
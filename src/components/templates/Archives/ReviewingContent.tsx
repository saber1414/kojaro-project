import React, { useState } from 'react'

const ReviewingContent = () => {
    const [tab, setTab] = useState("all");
    const [showItems, setShowItems] = useState<boolean>(false);
    const [showAuthor, setShowAuthor] = useState<boolean>(false);
    return (
        <div className="">
            <div className="flex items-center">
                <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                <h4 className="font-IRANYekan-Bold">مرور مطالب</h4>
            </div>
            <div className="mt-5">
                <span className='text-[13px]'>مطالب را فیلتر کنید</span>
                <div className="mt-2">
                    <button type="button" className='cursor-pointer bg-gray-200 flex items-center justify-center gap-x-2 rounded-full w-30 h-8'>
                        <svg width="16" height="16" className='fill-red-400' viewBox="0 0 256 256"><path d="M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z"></path></svg>
                        <span className='text-[13px]'>حذف همه</span>
                    </button>
                    <button type="button" className='cursor-pointer mt-4 bg-gray-200 flex items-center justify-center gap-x-2 rounded-full p-2 h-8'>
                        <span className='text-[13px]'>دسته: <small>تماشاخانه</small></span>
                        <div className="">x</div>
                    </button>
                </div>
            </div>
            <div className="mt-5 flex flex-col gap-y-2">
                <div className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={() => setTab("all")}
                        className='flex items-center justify-center w-5 h-5 border border-gray-300 rounded-full cursor-pointer'>
                        {
                            tab === "all" && (
                                <span className='flex items-center justify-center w-4 h-4 bg-blueMenu rounded-full'>
                                    <span className='block w-1.5 h-1.5 bg-white rounded-full'></span>
                                </span>
                            )
                        }
                    </button>
                    <span className='text-[13px]'>همه</span>
                </div>
                <div className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={() => setTab("last24Hours")}
                        className='flex items-center justify-center w-5 h-5 border border-gray-300 rounded-full cursor-pointer'>
                        {
                            tab === "last24Hours" && (
                                <span className='flex items-center justify-center w-4 h-4 bg-blueMenu rounded-full'>
                                    <span className='block w-1.5 h-1.5 bg-white rounded-full'></span>
                                </span>
                            )
                        }
                    </button>
                    <span className='text-[13px]'>۲۴ ساعت اخیر</span>
                </div>
                <div className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={() => setTab("lastWeek")}
                        className='flex items-center justify-center w-5 h-5 border border-gray-300 rounded-full cursor-pointer'>
                        {
                            tab === "lastWeek" && (
                                <span className='flex items-center justify-center w-4 h-4 bg-blueMenu rounded-full'>
                                    <span className='block w-1.5 h-1.5 bg-white rounded-full'></span>
                                </span>
                            )
                        }
                    </button>
                    <span className='text-[13px]'>هفته گذشته</span>
                </div>
                <div className="flex items-center gap-x-2">
                    <button
                        type="button"
                        onClick={() => setTab("lastMonth")}
                        className='flex items-center justify-center w-5 h-5 border border-gray-300 rounded-full cursor-pointer'>
                        {
                            tab === "lastMonth" && (
                                <span className='flex items-center justify-center w-4 h-4 bg-blueMenu rounded-full'>
                                    <span className='block w-1.5 h-1.5 bg-white rounded-full'></span>
                                </span>
                            )
                        }
                    </button>
                    <span className='text-[13px]'>ماه گذشته</span>
                </div>
            </div>
            <div className="mt-5 flex flex-col gap-y-2">
                <div className="flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-5 h-5 rounded-full bg-gray-300 relative overflow-hidden'>
                        <span className='bg-gray-400 h-3 w-[50%] absolute right-0 top-0'></span>
                    </button>
                    <span className='text-[13px] pt-px'>کمتر از ۵ دقیقه</span>
                </div>
                <div className="flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-5 h-5 rounded-full bg-gray-300 relative overflow-hidden'>
                        <span className='bg-gray-400 h-5 w-[50%] absolute right-0 top-0'></span>
                    </button>
                    <span className='text-[13px] pt-px'>بین ۵ تا ۳۰ دقیقه</span>
                </div>
                <div className="flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-5 h-5 rounded-full bg-gray-300 relative overflow-hidden'>
                        <span className='bg-gray-400 h-5 w-full absolute right-0 top-0'></span>
                    </button>
                    <span className='text-[13px] pt-px'>بیشتر از ۳۰ دقیقه</span>
                </div>
            </div>
            <div className="mt-5">
                <div className="w-full rounded-full border border-gray-300 h-8.5 overflow-hidden flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-6 h-6 rounded-full bg-gray-200 mr-2 flex items-center justify-center'>
                        <svg width="15" height="15" viewBox="0 0 256 256"><path d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"></path></svg>
                    </button>
                    <input type="text" placeholder='جست‌وجو در دسته' className='placeholder:text-[13px] text-[13px] w-full h-full outline-none bg-transparent' />
                </div>
                <div className="mt-3">
                    <div className={`flex flex-col gap-y-2 overflow-hidden transition-all duration-300 ${showItems ? "max-h-none" : "max-h-36"}`}>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>جاذبه</span>
                        </div>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>گردشگری</span>
                        </div>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>ایرانگردی</span>
                        </div>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>جهانگردی</span>
                        </div>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>فرهنگی</span>
                        </div>
                    </div>
                    {!showItems && (
                        <button
                            type="button"
                            onClick={() => setShowItems(true)}
                            className='cursor-pointer mt-2 flex items-center gap-x-2'
                        >
                            <svg width="12" height="12" className='fill-gray-text' viewBox="0 0 256 256"><path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"></path></svg>
                            <span className='text-[13px] pt-1 text-gray-text'>
                                10 دسته دیگر
                            </span>
                        </button>
                    )}
                </div>
            </div>
            <div className="mt-5">
                <div className="w-full rounded-full border border-gray-300 h-8.5 overflow-hidden flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-6 h-6 rounded-full bg-gray-200 mr-2 flex items-center justify-center'>
                        <svg width="15" height="15" viewBox="0 0 256 256"><path d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"></path></svg>
                    </button>
                    <input type="text" placeholder='جست‌وجو در نویسندگان' className='placeholder:text-[13px] text-[13px] w-full h-full outline-none bg-transparent' />
                </div>

                <div className="mt-3">
                    <div className={`flex flex-col gap-y-2 overflow-hidden transition-all duration-300 ${showAuthor ? "max-h-none" : "max-h-36"}`}>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>صابر</span>
                        </div>
                        <div className="flex items-center gap-x-2">
                            <input type="checkbox" className='w-4 h-4 cursor-pointer accent-green-1' />
                            <span className='text-[13px] pt-0.5'>حسن</span>
                        </div>
                    </div>
                    {!showAuthor && (
                        <button
                            type="button"
                            onClick={() => setShowAuthor(true)}
                            className='cursor-pointer mt-2 flex items-center gap-x-2'
                        >
                            <svg width="12" height="12" className='fill-gray-text' viewBox="0 0 256 256"><path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"></path></svg>
                            <span className='text-[13px] pt-1 text-gray-text'>
                                10 نویسنده دیگر
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ReviewingContent
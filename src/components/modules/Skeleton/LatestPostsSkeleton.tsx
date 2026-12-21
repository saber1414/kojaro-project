const LatestPostsSkeleton = () => {
    return (
        Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="border-b mb-4 rounded-md border-gray-200 dark:bg-dark2 pb-4 pt-4 flex flex-col-reverse sm:flex-row gap-x-4 lg:justify-normal justify-between bg-gray-200 animate-pulse p-4">
                <div className="xl:w-137.5 lg:w-90 md:w-120 sm:w-90 w-full h-auto flex flex-col justify-between">
                    <div>
                        <div className='font-IRANYekan-Bold xl:text-[18px] text-[15px] sm:pt-0 pt-5 block w-50 h-4 rounded-full bg-gray-300 dark:bg-dark'></div>
                        <p className='text-[14px] text-gray-500 pt-3 font-IRANYekan-Light h-4 rounded-full bg-gray-300 dark:bg-dark mt-4'></p>
                    </div>
                    <div className="flex items-center gap-x-4 pt-4 xl:pt-0">
                        <div className='flex items-center gap-x-2'>
                            <span className='text-gray-400 text-[13px] block h-4 rounded-full bg-gray-300 dark:bg-dark w-25'></span>
                        </div>
                        <div className='flex items-center gap-x-2'>
                            <span className='text-gray-400 text-[13px] block h-4 rounded-full bg-gray-300 dark:bg-dark w-25'></span>
                        </div>
                        <span className='text-gray-400 text-[13px] block h-4 rounded-full bg-gray-300 dark:bg-dark w-25'></span>
                    </div>
                </div>
                <div className='sm:w-35 w-full sm:h-35 h-full'>
                    <span className='w-[inherit] h-[inherit] rounded-lg block bg-gray-300 dark:bg-dark2'></span>
                </div>
            </div>
        ))
    )
}

export default LatestPostsSkeleton;
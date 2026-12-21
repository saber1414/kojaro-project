const BoxSkeleton = () => {
    return (
        <div className="mt-10">
            <div className="grid grid-rows-1 grid-cols-2 gap-4 animate-pulse">
                {
                    Array.from({ length: 3 }).map((_, index) => {
                        const isMain = index === 0
                        return (
                            <div key={`skeleton${index}`} className={`${isMain ? "col-span-2 h-100" : "col-span-1 h-50"} rounded-lg`}>
                                <div className="h-[inherit] px-4 rounded-md relative overflow-hidden bg-cover bg-no-repeat">
                                    <div className='absolute inset-0 bg-gray-200 dark:bg-dark2'></div>
                                    <div className="flex flex-col items-center justify-between h-[inherit] relative">
                                        <div className="xl:text-2xl mt-10 rounded-full text-white font-IRANYekan-Bold block line-clamp-3 bg-gray-300 dark:bg-dark2 h-4 w-70"></div>
                                        <div className="flex items-center justify-between pb-4 w-full">
                                            <div className="flex items-center gap-x-2">
                                                <span className='w-20 text-white rounded-full bg-gray-300 dark:bg-dark2 h-4 block'></span>
                                            </div>
                                            <div className="flex items-center gap-x-2">
                                                <span className='w-20 text-white rounded-full bg-gray-300 dark:bg-dark2 h-4 block'></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
};

export default BoxSkeleton;
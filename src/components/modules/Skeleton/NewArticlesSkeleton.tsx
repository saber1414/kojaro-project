const NewArticlesSkeleton = () => {
    return (
        Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className='flex gap-x-4 mb-2 animate-pulse '>
                <div className='lg:w-18 lg:h-12 w-[30%] rounded-md bg-gray-300 dark:bg-dark2'></div>
                <div className="flex flex-col mt-4 gap-y-2 w-full">
                    <span className='block w-full h-1 bg-gray-300 dark:bg-dark2 rounded-full'></span>
                    <span className='block w-full h-1 bg-gray-300 dark:bg-dark2 rounded-full'></span>
                </div>
            </div>
        ))
    )
}

export default NewArticlesSkeleton;
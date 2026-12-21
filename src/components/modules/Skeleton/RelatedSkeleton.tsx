const RelatedSkeleton = () => {
    return (
        Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='flex items-center gap-x-4 animate-pulse mb-1'>
                <span className='w-44 h-29.25 rounded-sm block bg-gray-200 dark:bg-dark2'></span>
                <div>
                    <span className='block bg-gray-200 dark:bg-dark2 w-50 h-2 rounded-full'></span>
                    <div className="flex items-center gap-x-2 mt-2">
                        <span className='block w-30 h-2 rounded-full bg-gray-200 dark:bg-dark2 '></span>
                    </div>
                </div>
            </div>
        ))
    )
}

export default RelatedSkeleton;
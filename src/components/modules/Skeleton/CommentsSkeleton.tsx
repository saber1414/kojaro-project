const CommentsSkeleton = () => {
    return (
        Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='animate-pulse mt-5'>
                <div className='flex items-start gap-x-2'>
                    <span className='w-10 h-10 block rounded-md bg-gray-200 dark:bg-dark2' />
                    <div>
                        <div className='flex items-center gap-x-2'>
                            <p className='w-30 h-2 rounded-full bg-gray-200 dark:bg-dark2'></p>
                            <span className='w-20 h-2 rounded-full bg-gray-200 dark:bg-dark2'></span>
                        </div>
                        <p className='bg-gray-200 dark:bg-dark2 w-50 h-2 rounded-full mt-2'></p>
                        <div className="flex items-center gap-x-2">
                            <div className="mt-2 bg-gray-200 dark:bg-dark2 w-4 h-2 rounded-full"></div>
                            <div className="mt-2 bg-gray-200 dark:bg-dark2 w-4 h-2 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        ))
    )
}

export default CommentsSkeleton;
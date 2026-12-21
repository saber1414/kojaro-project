const BookmarkSkeletopn = () => {
    return (
        Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className='flex gap-x-4 mb-4 mt-2 animate-pulse w-full'>
                <div className='w-46.5 h-31 rounded-sm bg-gray-200 dark:bg-dark2' />
                <div className="flex flex-col justify-between w-full">
                    <div className="w-full">
                        <span className='block bg-gray-200 dark:bg-dark2 h-4 w-1/3 rounded-full'></span>
                        <p className='mt-2 h-4 w-1/2 rounded-full bg-gray-200 dark:bg-dark2'></p>
                    </div>
                    <div className='flex items-center gap-x-2'>
                        <div className="w-4 h-4 bg-gray-200 dark:bg-dark2 rounded-sm"></div>
                        <div className='flex items-center gap-x-2'>
                            <div className="w-4 h-4 bg-gray-200 dark:bg-dark2 rounded-sm"></div>
                            <span className='bg-gray-200 dark:bg-dark2 block w-10 h-4 rounded-full'></span>
                        </div>
                    </div>
                </div>
            </div>
        ))
    )
}

export default BookmarkSkeletopn;
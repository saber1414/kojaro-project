const BookmarkSkeleton = () => {
    return (
        Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse p-4">
                <div className="bg-gray-100 h-10 rounded-sm p-2 flex items-center justify-between">
                    <div className="w-30 h-4 rounded-full bg-gray-200"></div>
                    <div className="flex items-center gap-x-4">
                        <div className="w-10 h-2 rounded-full bg-gray-200"></div>
                        <div className="w-10 h-2 rounded-full bg-gray-200"></div>
                    </div>
                </div>
            </div>
        ))
    )
}

export default BookmarkSkeleton;
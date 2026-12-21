const ArticleCardSkeleton = () => {
    return (
        <div className='h-90 flex flex-col justify-between animate-pulse'>
            <div>
                <div className="rounded-sm w-full h-48 bg-gray-200 dark:bg-dark2" />
                <div className="mt-4 space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-dark2 rounded w-full" />
                    <div className="h-4 bg-gray-200 dark:bg-dark2 rounded w-3/4" />
                </div>
            </div>
            <div className="flex items-center gap-x-4">
                <div className="flex items-center gap-x-2">
                    <div className="h-3 w-20 bg-gray-20 dark:bg-dark2  rounded" />
                </div>
                <div className="flex items-center gap-x-2">
                    <div className="w-4 h-4 bg-gray-200 dark:bg-dark2 rounded-full" />
                    <div className="h-3 w-16 bg-gray-200 dark:bg-dark2 rounded" />
                </div>
                <div className="flex items-center gap-x-2">
                    <div className="w-4 h-4 bg-gray-200 dark:bg-dark2 rounded-sm" />
                    <div className="h-3 w-12 bg-gray-200 dark:bg-dark2 rounded" />
                </div>
            </div>
        </div>
    );
};

export default ArticleCardSkeleton;
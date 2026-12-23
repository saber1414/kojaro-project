import React, { useMemo } from 'react'

type CommentBodyProps = {
    onClose: () => void;
    body: string;
    author: {
        _id: string,
        fullname?: string,
        username?: string,
        image?: string,
    };
    replies: any[];
    onDelete: (replyId: string) => void;
};

const getImageUrl = (image?: string): string => {
    if (!image) return "/images/emptyProfile.png";

    if (image.startsWith("http://") || image.startsWith("https://")) {
        return image;
    }

    return image.startsWith("/") ? image : `/${image}`;
};

const getAuthorId = (author: any): string => {
    if (!author) return "";
    if (typeof author === "string") return author;
    return author._id || "";
};

const CommentBody = ({ onClose, body, author, replies, onDelete }: CommentBodyProps) => {
    const sortedReplies = useMemo(() => {
        if (!replies.length) return [];

        return [...replies].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

    }, [replies]);

    return (
        <div onClick={onClose} className='fixed bg-overview top-0 right-0 left-0 bottom-0 z-50'>
            <div onClick={(e) => e.stopPropagation()} className="2xl:w-[40%] xl:w-[40%] lg:w-[50%] md:w-[60%] sm:w-[70%] w-[95%] absolute top-[10%] right-0 left-0 mx-auto my-0 rounded-sm bg-white dark:bg-dark flex flex-col">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center">
                        <span className='block w-1 h-5 absolute right-0 bg-green-500'></span>
                        <span className='text-[14px]'>متن دیدگاه</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className='cursor-pointer'>
                        <svg width="16" height="16" className='fill-gray-300' viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                    </button>
                </div>
                <span className="w-full h-px bg-gray-10 block"></span>
                <div className="mt-5 px-4 bg-gray-50 dark:bg-dark pb-4">
                    <div className="mb-5">
                        <div className="flex items-center gap-x-1 relative">
                            <img src={getImageUrl(author?.image)} alt="user image" className='w-8' />
                            <span className='block absolute w-2 h-2 rounded-full bottom-0 bg-green-500'></span>
                            <small className='text-gray-400'>{author.username || author.fullname}</small>
                        </div>
                    </div>
                    <p className='text-[13px] text-gray-60'>{body}</p>
                </div>
                {sortedReplies.length > 0 && (
                    <div className="border-t border-gray-100 pt-4">
                        {sortedReplies.map((reply, index) => {
                            const prevReply = index > 0 ? sortedReplies[index - 1] : null;
                            const isSameAuthor =
                                prevReply &&
                                getAuthorId(prevReply.author) === getAuthorId(reply.author);

                            return (
                                <div
                                    key={reply._id}
                                    className="p-3 bg-gray-50 rounded-lg"
                                >
                                    {!isSameAuthor && (
                                        <div className="flex items-center flex-row-reverse justify-start mb-5 gap-x-2">
                                            <img
                                                src={getImageUrl(
                                                    typeof reply.author === "object"
                                                        ? reply.author?.image
                                                        : undefined
                                                )}
                                                alt="reply user"
                                                className='w-7 h-7 rounded-full object-cover'
                                            />
                                            <div className="flex flex-col">
                                                <small className='text-[12px] text-gray-700 font-IRANYekan-Bold'>
                                                    {typeof reply.author === "object"
                                                        ? reply.author?.fullname || reply.author?.username || "کاربر ناشناس"
                                                        : "کاربر"}
                                                </small>
                                                {reply.isSpoiler && (
                                                    <span className="text-[10px] text-red-500">
                                                        ⚠️ اسپویل
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex gap-x-2 justify-end items-center">
                                        <p className={`text-[13px] text-end text-gray-600 ${index === 0 ? "pt-0" : "pt-0"}`}>
                                            {reply.content}
                                        </p>
                                        <button 
                                        type="button" 
                                        onClick={() => onDelete(reply._id)}
                                        className='cursor-pointer'>
                                            <svg
                                                xmlns='http://www.w3.org/2000/svg'
                                                width='16'
                                                height='16'
                                                fill='currentColor'
                                                className='bi bi-trash fill-red-500'
                                                viewBox='0 0 16 16'
                                            >
                                                <path d='M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z'></path>
                                                <path d='M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z'></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CommentBody;
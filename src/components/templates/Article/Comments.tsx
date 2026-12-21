"use client"
import { forwardRef, useEffect, useState } from 'react'
import CommentBox from './CommentBox';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { fetchArticleComments, reactionToComment } from '@/features/comments/comments';
import CommentsSkeleton from '@/components/modules/Skeleton/CommentsSkeleton';
import { Comment } from '@/types/comment';
import { formatDate } from '@/types/formatDate';
import toast from 'react-hot-toast';
import { getImageSrc } from '@/utils/getImageSrc';
import EmptyComments from '@/components/modules/UserPandel/EmptyComments';
import Pagination from '@/components/modules/Pagination/Pagination';

type ReactionType = 'like' | 'laugh' | 'heart' | 'think' | 'moai' | 'dislike' | null;

type CommentsProps = {
  slug: string;
  articleId: string;
};

const Comments = forwardRef<HTMLDivElement, CommentsProps>(({ slug, articleId }, ref) => {
  const dispatch = useAppDispatch();
  const { isLoading, articleComments, articlePagination } = useAppSelector(state => state.comments);

  const [tab, setTab] = useState<string>("comments");
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    if (!slug) return;
    dispatch(fetchArticleComments({ param: slug, page, limit: 10 }))
  }, [dispatch, slug, page]);

  const reactionButtons = [
    { key: 'like' as const, emoji: '👍', label: 'لایک' },
    { key: 'laugh' as const, emoji: '😂', label: 'خنده' },
    { key: 'heart' as const, emoji: '❤️', label: 'عشق' },
    { key: 'think' as const, emoji: '🤔', label: 'فکر' },
    { key: 'moai' as const, emoji: '🗿', label: 'مجسمه' },
    { key: 'dislike' as const, emoji: '👎', label: 'نپسندیدن' },
  ];

  const renderReactionIcon = (reaction: ReactionType) => {
    if (!reaction) return '👍';
    const icons: Record<NonNullable<ReactionType>, string> = {
      like: '👍',
      laugh: '😂',
      heart: '❤️',
      think: '🤔',
      moai: '🗿',
      dislike: '👎'
    };
    return icons[reaction];
  };

  const toggleReactionBox = (commentId: string) => {
    setActiveCommentId(activeCommentId === commentId ? null : commentId);
  };

  const handleReaction = async (commentId: string, reaction: ReactionType) => {
    if (!reaction) return;
    try {
      await dispatch(reactionToComment({ _id: commentId, type: reaction })).unwrap();
    } catch (err: any) {
      toast.error(err);
    } finally {
      setActiveCommentId(null);
    }
  };

  const totalPages = articlePagination?.totalPages ?? 1;
  const currentPage = articlePagination?.page ?? page;

  const renderComment = (comment: Comment) => {
    const isActive = activeCommentId === comment._id;

    const reactionCounts = comment.reactionCounts ?? {
      like: 0, heart: 0, laugh: 0, think: 0, moai: 0, dislike: 0,
    };
    const totalReactions = Object.values(reactionCounts).reduce((s, n) => s + (n || 0), 0);
    const myReaction = comment.reactions?.length
      ? (comment.reactions[0]?.type ?? null)
      : null;

    return (
      <>
        <div key={comment._id}>
          <div className='flex items-start gap-x-2'>
            <img
              src={getImageSrc(comment.author?.image!)}
              alt="profile img"
              className='w-10 rounded-full'
            />
            <div className="flex-1">
              <div className='flex items-center gap-x-2'>
                <p className='font-IRANYekan-Bold text-[14px]'>
                  {comment.author?.username || comment.author?.fullname || "کاربر"}
                </p>
                <span className='font-IRANYekan-Light text-[13px]'>
                  {formatDate(comment.createdAt)}
                </span>
              </div>
              <p className='font-IRANYekan-Light mt-2'>{comment.content}</p>
              <div className="mt-4 flex items-center gap-x-2">
                {totalReactions > 0 && (
                  <div className="bg-gray-200 dark:bg-dark2 w-15 flex items-center justify-center gap-x-2 h-7 rounded-full">
                    <div
                      onClick={() => toggleReactionBox(comment._id)}
                      className='cursor-pointer flex items-center'
                    >
                      <span className='text-[16px]'>{renderReactionIcon(myReaction)}</span>
                      <span className='text-[13px] block mt-1'>{totalReactions}</span>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => toggleReactionBox(comment._id)}
                  className='cursor-pointer relative z-20'
                >
                  <svg width="16" height="16" className="dark:fill-white" viewBox="0 0 256 256">
                    <path d="M178.39,158c-11,19.06-29.39,30-50.39,30s-39.36-10.93-50.39-30a12,12,0,0,1,20.78-12c3.89,6.73,12.91,18,29.61,18s25.72-11.28,29.61-18a12,12,0,1,1,20.78,12ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128ZM92,124a16,16,0,1,0-16-16A16,16,0,0,0,92,124Zm72-32a16,16,0,1,0,16,16A16,16,0,0,0,164,92Z" />
                  </svg>
                  {isActive && (
                    <div className="w-73 h-13 bg-gray-10 dark:bg-dark2 rounded-full p-2 absolute -top-12.75 right-0 flex items-center gap-x-4 z-30">
                      {reactionButtons.map((btn) => (
                        <div
                          key={btn.key}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReaction(comment._id, btn.key);
                          }}
                          className='cursor-pointer hover:scale-110 transition-transform'
                        >
                          <svg width="32" height="32" viewBox="0 0 32 32">
                            <text x="16" y="24" textAnchor="middle" fontSize="24">{btn.emoji}</text>
                          </svg>
                        </div>
                      ))}
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
          {
            comment.isAnswer && (
              isLoading ? (
                <CommentsSkeleton />
              ) : (
                comment.replies?.map((comment) => (
                  <div key={comment._id} className='flex items-start gap-x-2 mt-5 mr-10'>
                    <img
                      src={getImageSrc(comment.author?.image!)}
                      alt="profile img"
                      className='w-10 rounded-full'
                    />
                    <div className="flex-1">
                      <div className='flex items-center gap-x-2'>
                        <p className='font-IRANYekan-Bold text-[14px]'>
                          {comment.author?.username || comment.author?.fullname || "کاربر"}
                        </p>
                        <span className='font-IRANYekan-Light text-[13px]'>
                          {formatDate(comment.createdAt)}
                        </span>
                      </div>
                      <p className='font-IRANYekan-Light mt-2'>{comment.content}</p>
                    </div>
                  </div>
                ))
              )
            )
          }
          <span className='block w-full h-px my-4 bg-gray-200'></span>
        </div>
      </>
    );
  };

  return (
    <div ref={ref} className='mt-20'>
      <div className="flex items-center gap-x-2">
        <span className='w-1 h-6 bg-blueMenu block'></span>
        <p className='font-IRANYekan-Bold'>نظرات</p>
      </div>
      <div id='comment-box'>
        <CommentBox
          numberOfComments={articleComments.length}
          articleId={articleId}
        />
      </div>
      <div className="mt-10">
        <ul className='flex items-center gap-x-6'>
          <li>
            <button
              type="button"
              onClick={() => setTab("comments")}
              className={`cursor-pointer relative ${tab === "comments" ? "text-blueMenu" : "text-gray-text dark:text-white"} font-IRANYekan-Light`}>
              دیدگاه ها
              {tab === "comments" && <span className='absolute block w-full h-0.5 -bottom-4.25 bg-blueMenu'></span>}
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setTab("questions")}
              className={`cursor-pointer relative ${tab === "questions" ? "text-blueMenu" : "text-gray-text dark:text-white"} font-IRANYekan-Light`}>
              سوالات
              {tab === "questions" && <span className='absolute block w-full h-0.5 -bottom-4.25 bg-blueMenu'></span>}
            </button>
          </li>
        </ul>
        <span className='block w-full h-px my-4 bg-gray-200'></span>
        {tab === "comments" && (
          <div className='mt-5'>
            {
              isLoading ? (
                <CommentsSkeleton />
              ) : articleComments.length ? (
                articleComments.map(comment => (
                  <div key={comment._id}>
                    {renderComment(comment)}
                  </div>
                ))
              ) : (
                <EmptyComments />
              )
            }
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => {
                setPage(p);
              }}
            />
          </div>
        )}
        {tab === "questions" && (
          <div className='flex items-center flex-col gap-y-1 mt-5'>
            <img src="/images/no-comment.png" className='w-30' alt="questions image" />
            <p className='font-IRANYekan-Bold text-[14px]'>هنوز چیزی ثبت نشده!</p>
            <span className='text-[14px] font-IRANYekan-Light'>منتظر مشارکت شما هستیم</span>
          </div>
        )}
      </div>
      {activeCommentId !== null && (
        <div
          onClick={() => setActiveCommentId(null)}
          className="fixed inset-0 z-10"
        ></div>
      )}
    </div>
  )
})

Comments.displayName = 'Comments';

export default Comments;
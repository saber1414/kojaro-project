"use client";
import { checkFollow, fetchFollowCount, followTarget, makeKey, unfollowTarget } from "@/features/follows/follows";
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import { findMenuBySlug } from "@/utils/findSlug";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";

const CategoryList = () => {
    const dispatch = useAppDispatch();
    const { menus } = useAppSelector((s) => s.menus);
    const { countsMap, isFollowingMap, pendingMap } = useAppSelector((s) => s.follows);

    const params = useParams();
    const rawSlug = params?.slug;
    const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;
    const [isChecking, setIsChecking] = useState(false);

    const currentMenu = useMemo(
        () => (slug ? findMenuBySlug(menus, slug) : null),
        [menus, slug]
    );

    const targetId = currentMenu?._id;
    const followKey = targetId ? makeKey("ArticleCategory", targetId) : "";
    const followerCount = followKey ? countsMap[followKey] ?? 0 : null;
    const isFollowing = followKey ? Boolean(isFollowingMap[followKey]) : false;
    const isPending = followKey ? Boolean(pendingMap?.[followKey]) : false;

    useEffect(() => {
        if (!targetId) return;
        setIsChecking(true);
        Promise.all([
            dispatch(fetchFollowCount({ targetType: "ArticleCategory", targetId })),
            dispatch(checkFollow({ targetType: "ArticleCategory", targetId })),
        ]).finally(() => setIsChecking(false));
    }, [targetId, dispatch]);

    const isTogglingRef = useRef(false);
    const handleFollowToggle = async () => {
        if (!targetId || isTogglingRef.current) return;
        isTogglingRef.current = true;
        try {
            if (isFollowing) {
                await dispatch(unfollowTarget({ targetType: "ArticleCategory", targetId })).unwrap();
            } else {
                await dispatch(followTarget({ targetType: "ArticleCategory", targetId })).unwrap();
            }
        } catch (err) {
            toast.error(typeof err === "string" ? err : "خطا در عملیات");
        } finally {
            isTogglingRef.current = false;
        }
    };

    if (!currentMenu) {
        return <div className="px-8 mt-5 text-dark2">در حال بارگذاری...</div>;
    };

    return (
        <div className="px-8">
            <div className="flex justify-between items-center mt-5">
                <h3 className="text-2xl">{currentMenu.name}</h3>
                <div className="flex items-center gap-x-4">
                    <span className="text-[14px] text-dark2">
                        {followerCount === null ? "—" : `${followerCount} دنبال کننده`}
                    </span>
                    <button
                        type="button"
                        aria-pressed={isFollowing}
                        disabled={isPending}
                        onClick={handleFollowToggle}
                        className="cursor-pointer w-40 h-8 bg-dark text-white text-[14px] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-x-2 rounded-full px-4"
                    >
                        {/* svg */}
                        <span className="text-white text-[13px]">
                            {isPending ? (
                                <span className="dots" />
                            ) : isFollowing ? (
                                "لغو دنبال کردن"
                            ) : (
                                "دنبال کردن"
                            )}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CategoryList;
export const FOLLOW_TARGET_TYPES = ["User", "Category"] as const;
export type FollowTargetType = (typeof FOLLOW_TARGET_TYPES)[number];
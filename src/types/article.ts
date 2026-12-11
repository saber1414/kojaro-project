export interface Article {
    _id?: string;
    title?: string;
    slug?: string;
    excerpt?: string;
    content?: string;
    coverImage?: string;
    coverImagePublicId?: string | null;
    author?: {
        _id: string;
        username: string;
        image: string;
        fullname: string
    };
    categories?: [
        {
            _id: string;
            name: string;
            slug: string;
            icon: string | null
        }
    ];
    tags?: string[];
    status?: "draft" | "published" | "archived";
    articleCategory?: {
        _id: string;
        name: string;
        slug: string
    };
    comments?: string[];
    views?: number;
    readingTime?: number;
    metaTitle?: string | null;
    metaDescription?: string | null;
    publishedAt?: string | null;
    dislikeCount: number;
    likeCount: number;
    userReaction: string;
    createdAt: string;
    updatedAt?: string;
};
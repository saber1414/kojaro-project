export interface BookmarkArticle {
    _id?: string;
    title?: string;
    slug?: string;
}

export interface Bookmark {
    _id?: string;
    articles?: (string | BookmarkArticle)[];
    user?: {
        _id?: string;
        username?: string;
        image?: string;
        fullname?: string;
    };
    note?: string;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
    articlesCount?: number;
}
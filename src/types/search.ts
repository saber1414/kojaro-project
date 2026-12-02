export type SearchArticle = {
    _id: string;
    title: string;
    slug: string;
    coverImage?: string | null;
    excerpt?: string | null;
    readingTime?: number;
    publishedAt?: string;
    articleCategory?: { name: string; slug: string } | null;
};

export type SearchCategory = {
    _id: string,
    name: string,
    slug: string
};

export type SearchResult = {
    articles: SearchArticle[],
    articleCategory: SearchCategory[],
    total: number,
    articleTotal: number;
    categoryTotal: number;
}
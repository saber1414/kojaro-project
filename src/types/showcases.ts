export interface ShowCases {

    _id: string,
    title: string,
    slug: string,
    description: string,
    coverImage: string | null,
    isActive: boolean,
    isFeatured: boolean,
    order: number,
    articles: [
        {
            article: {
                _id: string,
                title: string,
                slug: string,
                coverImage: string | null,
            },
            order: number
        }
    ],
    subsections: string[],
    createdBy: {
        _id: string,
        username: string,
        image: string | null,
        fullname: string | null
    },
    createdAt: string,
    updatedAt: string
};
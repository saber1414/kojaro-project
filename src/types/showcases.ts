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
    subsections: [
        {
            _id: string
            title: string
            slug: string
            mode: "manual" | "auto"
            sortBy?: string | null
            articles: any[]
            limit: number
            order: number
            isActive: boolean
        }
    ],
    createdBy: {
        _id: string,
        username: string,
        image: string | null,
        fullname: string | null
    },
    createdAt: string,
    updatedAt: string
};
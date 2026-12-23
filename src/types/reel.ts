export interface Reel {
    _id: string;
    title: string;
    reels: string;
    poster: string;
    user: {
        _id: string;
        username: string;
        image: string;
        fullname: string | null
    };
    createdAt: string;
    updatedAt: string
};
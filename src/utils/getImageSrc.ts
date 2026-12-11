export const getImageSrc = (src?: string | null) => {
    if (!src) return "/images/profile.jpg";
    if (src.startsWith("http") || src.startsWith("/")) return src;
    
    return `/${src}`;
};
import { Menu } from "@/types/menu";

export const findMenuBySlug = (menus: Menu[] | undefined, slug: string): Menu | undefined => {
    if (!menus) return undefined;

    for (const menu of menus) {
        if (menu.slug === slug) return menu;
        if (menu.children && menu.children.length > 0) {
            const found = findMenuBySlug(menu.children, slug);
            if (found) return found
        }
    }

    return undefined;
};

export const findMenuPath = (menus: Menu[] | undefined, slug: string): string[] => {
    if (!menus) return [];

    for (const menu of menus) {
        if (menu.slug === slug) return [menu._id];
        if (menu.children && menu.children.length > 0) {
            const path = findMenuPath(menu.children, slug);
            if (path.length > 0) return [menu._id, ...path]
        }
    };

    return []
};
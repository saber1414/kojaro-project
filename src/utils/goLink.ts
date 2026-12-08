import { Menu } from "@/types/menu";

export const goLink = (menus: Menu) => {
    return `/archive?articles=${menus.slug}`
};
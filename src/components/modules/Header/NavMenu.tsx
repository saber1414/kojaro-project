"use client"
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import { fetchMenus } from "@/features/menus/menus";
import Link from "next/link";
import { useEffect } from "react";

type MenuNode = {
  _id: string;
  name: string;
  slug: string;
  icon?: string | null;
  children?: MenuNode[]
};

const NavMenu = () => {
  const dispath = useAppDispatch();
  const { menus } = useAppSelector(state => state.menus);
  const { user } = useAppSelector(state => state.auth)

  useEffect(() => {
    dispath(fetchMenus())
  }, [dispath]);

  return (
    <div className="mt-8 flex items-center justify-center shadow-[0px_0.2px_0px_0px_rgba(0,0,0,0.1)] shadow-white2 pb-2">
      {
        user?.role !== "admin" && user?.role !== "author" && (
          <Link href="/userPanel" type="button" className={`cursor-pointer flex flex-col items-center justify-center gap-y-1 pl-6 ${!user && "hidden"}`}>
            <svg width="16" height="16" fill="var(--grey-1)" className="dark:fill-white" viewBox="0 0 256 256"><path d="M212,76H32A12,12,0,0,0,20,88v48a100.24,100.24,0,0,0,26.73,68H32a12,12,0,0,0,0,24H208a12,12,0,0,0,0-24H193.27a100.75,100.75,0,0,0,20-32A44,44,0,0,0,256,128v-8A44.05,44.05,0,0,0,212,76Zm-16,60a76.27,76.27,0,0,1-42,68H86a76.27,76.27,0,0,1-42-68V100H196Zm36-8a20,20,0,0,1-12.57,18.55A97.17,97.17,0,0,0,220,136V101.68A20,20,0,0,1,232,120ZM68,48V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Zm40,0V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Zm40,0V24a12,12,0,0,1,24,0V48a12,12,0,0,1-24,0Z"></path></svg>
            <span>کجارو من</span>
          </Link>
        )
      }
      <ul className="flex items-center gap-x-8 text-[14.5px]">
        {(menus as MenuNode[]).map((menu) => {
          const hasChildren = (menu.children?.length ?? 0) > 0;
          return (
            <li key={menu._id} className="relative group">
              <Link
                href={`/category/${menu.slug}`}
                className="cursor-pointer flex flex-col items-center justify-center gap-y-1.5"
              >
                {menu.icon ? (
                  <img src={menu.icon} alt="" className="w-4.5 h-4.5" />
                ) : null}
                <span>{menu.name}</span>
              </Link>
              {hasChildren && (
                <div className="shadow-2xl absolute w-37.5 top-10.25 -right-5.25 z-30 transition-all ease-in-out duration-500 hidden group-hover:block">
                  <div className="bg-white dark:bg-dark2 w-45 mt-5 rounded-sm py-2">
                    {menu.children!.map((child) => (
                      <Link
                        key={child._id}
                        href={`/category/${child.slug}`}
                        className="flex gap-x-2 px-2 mb-4 hover:text-blueMenu"
                      >
                        {child.icon ? (
                          <img src={child.icon} alt={child.name} className="w-5 h-5" />
                        ) : null}
                        <span className="text-[14px]">{child.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  )
}

export default NavMenu;
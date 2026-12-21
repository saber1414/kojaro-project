import React, { useMemo, useState } from 'react'
import { ArchiveFilters } from './ArchiveBox';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import Categories from '@/app/adminPanel/categories/page';

type ReviewingContentProps = {
    filters: ArchiveFilters,
    setFilters: React.Dispatch<React.SetStateAction<ArchiveFilters>>
    onReset: () => void;
};

type MenuNode = {
    _id: string;
    name: string;
    slug: string;
    icon?: string | null;
    parentId?: string | null;
    children?: MenuNode[];
};

type FlatMenuItem = {
    _id: string;
    name: string;
    slug: string;
    depth: number;
};

type TimeRange = "all" | "last24Hours" | "lastWeek" | "lastMonth";
type ReadingTime = "all" | "under5" | "5to30" | "over30";

const timeRangeOptions: { value: TimeRange, lable: string }[] = [
    { value: "all", lable: "همه" },
    { value: "last24Hours", lable: "۲۴ ساعت اخیر" },
    { value: "lastWeek", lable: "هفته گذشته" },
    { value: "lastMonth", lable: "ماه گذشته" }
];

const readingTimeOptions: { value: ReadingTime; label: string; fill: string }[] = [
    { value: "under5", label: "کمتر از ۵ دقیقه", fill: "h-3" },
    { value: "5to30", label: "بین ۵ تا ۳۰ دقیقه", fill: "h-5" },
    { value: "over30", label: "بیشتر از ۳۰ دقیقه", fill: "h-full" },
];

const EXCLUDED_SLUGS = ["kojaro-plus"];

const ReviewingContent = ({ filters, setFilters, onReset }: ReviewingContentProps) => {
    const { menus } = useAppSelector(state => state.menus);

    const [searchCategory, setSearchCategory] = useState("");


    const [tab, setTab] = useState("all");
    const [showItems, setShowItems] = useState<boolean>(false);

    const setTimeRange = (value: TimeRange) => {
        setFilters((prev) => ({ ...prev, timeRange: value }))
    };

    const toggleReadingTime = (value: ReadingTime) => {
        setFilters((prev) => ({
            ...prev,
            readingTime: prev.readingTime === value ? "all" : value,
        }))
    };

    const filteredMenus = useMemo(() => {
        if (!menus) return [];

        const withoutExcluded = menus.filter((menu) => !EXCLUDED_SLUGS.includes(menu.slug));

        const q = searchCategory.trim();
        if (!q) return withoutExcluded;

        const match = (node: MenuNode) =>
            node.name.toLowerCase().includes(q) ||
            node.slug.toLowerCase().includes(q);

        return withoutExcluded
            .map((parent) => {
                const parentMatch = match(parent);
                const matchedChildren = (parent.children ?? []).filter(match);

                if (parentMatch) return parent;
                if (matchedChildren.length > 0) {
                    return { ...parent, children: matchedChildren }
                };

                return null;
            })
            .filter(Boolean) as MenuNode[]
    }, [menus, searchCategory]);

    const flatMenuItems = useMemo(() => {
        const reslut: FlatMenuItem[] = [];

        const walk = (nodes: MenuNode[], depth: number) => {
            for (const node of nodes) {
                reslut.push({
                    _id: node._id,
                    name: node.name,
                    slug: node.slug,
                    depth
                });
                if (node.children?.length) {
                    walk(node.children, depth + 1)
                }
            }
        };

        walk(filteredMenus, 0);
        return reslut;
    }, [filteredMenus]);

    const clearAllFilters = () => {
        setFilters({
            categories: [],
            authors: [],
            searchCategory: "",
            searchAuthor: "",
            timeRange: "all",
            readingTime: "all",
        });
        setSearchCategory("");
        setTab("all");
        onReset()
    };

    const hasActiveFilters =
        filters.categories.length > 0 ||
        filters.authors.length > 0 ||
        filters.timeRange !== "all" ||
        filters.readingTime !== "all";

    const getCategoryName = (slug: string) =>
        flatMenuItems.find((menu) => menu.slug === slug)?.name ?? slug;

    const getTimeRangeLable = (value: string) =>
        timeRangeOptions.find((option) => option.value === value)?.lable ?? value;

    const getReadingTimeLabel = (value: string) =>
        readingTimeOptions.find((option) => option.value === value)?.label ?? value;

    const toggleCategory = (slug: string) => {
        setFilters((prev) => ({
            ...prev,
            categories: prev.categories.includes(slug) ? 
                prev.categories.filter((s) => s !== slug) :
                [...prev.categories, slug]
        }))
    }

    return (
        <div>
            <div className="flex items-center">
                <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                <h4 className="font-IRANYekan-Bold">مرور مطالب</h4>
            </div>
            {
                hasActiveFilters && (
                    <div className="mt-5">
                        <span className='text-[13px]'>مطالب را فیلتر کنید</span>
                        <div className="mt-2">
                            <button
                                type="button"
                                onClick={clearAllFilters}
                                className='cursor-pointer bg-gray-200 dark:bg-dark2 flex items-center justify-center gap-x-2 rounded-full w-30 h-8'>
                                <svg width="16" height="16" className='fill-red-400' viewBox="0 0 256 256"><path d="M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z"></path></svg>
                                <span className='text-[13px]'>حذف همه</span>
                            </button>
                            <div className="flex items-center gap-x-2 flex-wrap">
                                {
                                    filters.categories.length > 0 && (
                                        filters.categories.map((slug: string) => (
                                            <div key={slug} className="flex gap-x-2 flex-wrap">
                                                <button 
                                                type="button" 
                                                 onClick={() => toggleCategory(slug)}
                                                className='cursor-pointer mt-4 bg-gray-200 dark:bg-dark2 flex items-center justify-center gap-x-2 rounded-full p-2 h-8'>
                                                    <small className='text-[12px]'>دسته: <span className='text-[13px]'>{getCategoryName(slug)}</span></small>
                                                    <div className="">x</div>
                                                </button>
                                            </div>
                                        ))
                                    )
                                }
                                {
                                    filters.timeRange !== "all" && (
                                        <button
                                            type="button"
                                            onClick={() => setFilters((prev) => ({ ...prev, timeRange: "all" }))}
                                            className='cursor-pointer mt-4 bg-gray-200 flex items-center justify-center gap-x-2 rounded-full p-2 h-8'
                                        >
                                            <small className='text-[12px]'>
                                                زمان: <span className='text-[13px]'>{getTimeRangeLable(filters.timeRange)}</span>
                                            </small>
                                            <span className='text-gray-600 text-[13px]'>×</span>
                                        </button>
                                    )
                                }
                                {
                                    filters.readingTime !== "all" && (
                                        <button
                                            type="button"
                                            onClick={() => setFilters((prev) => ({ ...prev, readingTime: "all" }))}
                                            className='cursor-pointer mt-4 bg-gray-200 dark:bg-dark2 flex items-center justify-center gap-x-2 rounded-full p-2 h-8'
                                        >
                                            <small className='text-[12px]'>
                                                مدت: <span className='text-[13px]'>{getReadingTimeLabel(filters.readingTime)}</span>
                                            </small>
                                            <span className='text-gray-600 text-[13px]'>×</span>
                                        </button>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                )
            }
            <div className="mt-5 flex flex-col gap-y-2">
                {
                    timeRangeOptions.map((opt) => (
                        <div key={opt.value} className="flex items-center gap-x-2">
                            <button
                                type="button"
                                onClick={() => setTimeRange(opt.value)}
                                className='flex items-center justify-center w-5 h-5 border border-gray-300 dark:bg-dark2 rounded-full cursor-pointer'>
                                {
                                    filters.timeRange === opt.value && (
                                        <span className='flex items-center justify-center w-4 h-4 bg-blueMenu rounded-full'>
                                            <span className='block w-1.5 h-1.5 bg-white rounded-full'></span>
                                        </span>
                                    )
                                }
                            </button>
                            <span className='text-[13px]'>{opt.lable}</span>
                        </div>
                    ))
                }
            </div>
            <div className="mt-5 flex flex-col gap-y-2">
                {readingTimeOptions.map((opt) => {
                    const isActive = filters.readingTime === opt.value;
                    return (
                        <div key={opt.value} className="flex items-center gap-x-2">
                            <button
                                type="button"
                                onClick={() => toggleReadingTime(opt.value)}
                                className={`cursor-pointer w-5 h-5 rounded-full relative overflow-hidden ${isActive ? "bg-blueMenu" : "bg-gray-300"}`}
                            >
                                <span className={`absolute right-0 top-0 w-1/2 ${isActive ? "bg-white/40" : "bg-gray-400"} ${opt.fill}`} />
                            </button>
                            <span className={`text-[13px] pt-px ${isActive ? "font-IRANYekan-Bold" : ""}`}>{opt.label}</span>
                        </div>
                    );
                })}
            </div>
            <div className="mt-5">
                <div className="w-full rounded-full border border-gray-300 h-8.5 overflow-hidden flex items-center gap-x-2">
                    <button type="button" className='cursor-pointer w-6 h-6 rounded-full bg-gray-200 mr-2 flex items-center justify-center'>
                        <svg width="15" height="15" viewBox="0 0 256 256"><path d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"></path></svg>
                    </button>
                    <input
                        type="text"
                        value={searchCategory}
                        onChange={(e) => setSearchCategory(e.target.value)}
                        placeholder='جست‌وجو در دسته'
                        className='placeholder:text-[13px] text-[13px] w-full h-full outline-none bg-transparent' />
                </div>
                <div className="mt-3">
                    <div className={`flex flex-col gap-y-2 overflow-auto transition-all duration-300 ${showItems ? "max-h-none" : "h-36"}`}>
                        {
                            flatMenuItems.length ? (
                                flatMenuItems.map((menu) => {
                                    const isSelected = filters.categories.includes(menu.slug);
                                    return (
                                        <div key={menu._id} className="flex items-center gap-x-2">
                                            <input 
                                            type="checkbox" 
                                            checked={isSelected}
                                            onChange={() => toggleCategory(menu.slug)}
                                            className='w-4 h-4 cursor-pointer accent-green-1' />
                                            <span className='text-[13px] pt-0.5'>{menu.name}</span>
                                        </div>
                                    )
                                })
                            ) : (
                                <p className="text-[13px] opacity-50 mt-2">هیچ دسته ای یافت نشد</p>
                            )
                        }
                    </div>
                    {!showItems && (
                        <button
                            type="button"
                            onClick={() => setShowItems(true)}
                            className='cursor-pointer mt-2 flex items-center gap-x-2'
                        >
                            <svg width="12" height="12" className='fill-gray-text' viewBox="0 0 256 256"><path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"></path></svg>
                            <span className='text-[13px] pt-1 text-gray-text'>
                                {flatMenuItems.length} دسته دیگر
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
};

export default ReviewingContent;
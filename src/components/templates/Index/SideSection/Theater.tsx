"use client"
import { useAppSelector } from '@/features/hooks';
import Link from 'next/link';
import { useMemo } from 'react';
import Loading from '../../Loading/Loading';
import { formatDate } from '@/types/formatDate';
import BoxSkeleton from '@/components/modules/Skeleton/BoxSkeleton';

const Theater = () => {
    const { isLoading, showcases } = useAppSelector(state => state.showcases);

    const theaters = useMemo(() => {
        if (!showcases.length) return null;

        const found =
            showcases.find((s) => s.slug === "theater") ??
            showcases.find((s) => s.title === "تماشاخانه") ??
            null;

        if (!found) return null;
        const articles = [...(found.articles ?? [])]
            .filter((item) => item.article && typeof item.article === "object")
            .sort((a, b) =>
                new Date(b.article.publishedAt ?? 0).getTime() -
                new Date(a.article.publishedAt ?? 0).getTime()
            )
            .slice(0, 3)
            .map((item) => item.article);

        return { ...found, articles };
    }, [showcases]);

    const TheaterCard = ({ item, isMain }: { item: any, isMain: boolean }) => {
        if (!item) return null;
        const isFirst = isMain;

        return (
            <div className={`${isFirst ? "col-span-2 row-span-1 h-100" : "col-span-1 row-span-1 h-50"} rounded-lg`}>
                <div className={` h-[inherit] px-4 rounded-md relative overflow-hidden bg-cover bg-no-repeat`}
                    style={{ backgroundImage: `url(${item.coverImage})` }}
                >
                    <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent'></div>
                    <div className="flex flex-col items-center justify-between h-[inherit] relative">
                        <Link href={`/article/${item.slug}`} className={`${isFirst ? "xl:text-2xl pt-15" : "xl:text-[16px] text-[14px] pt-8"} text-white font-IRANYekan-Bold block`}>
                            {item.title}
                        </Link>
                        <div className={`flex items-center justify-between pb-4 ${isFirst ? "-bottom-60" : "-bottom-25"} w-full`}>
                            <div className="flex items-center gap-x-2">
                                <svg width="12" height="12" className='fill-white' viewBox="0 0 256 256"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H157l19.52,19.51a12,12,0,0,1-17,17l-40-40A12,12,0,0,1,128,116h56A12,12,0,0,1,196,128Z"></path></svg>
                                <span className='text-[13px] text-white'>
                                    مطالعه {item.readingTime ?? "-"} دقیقه
                                </span>
                            </div>
                            <div className="flex items-center gap-x-2">
                                <svg width="12" height="12" fill="var(--white)" viewBox="0 0 256 256" className="[&amp;&gt;*]:stroke-white fill-white"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"></path></svg>
                                <span className='text-[13px] text-white'>
                                    {formatDate(item.publishedAt || item.createdAt)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    };

    if (isLoading && !theaters) {
        return (
            <div className="mt-10">
                <div className="flex items-center mt-5">
                    <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                    <h4 className="font-IRANYekan-Bold">تماشاخانه</h4>
                </div>
                <div className="mt-10 h-100 flex items-center justify-center">
                    <BoxSkeleton />
                </div>
            </div>
        );
    }

    if (!theaters || !theaters.articles.length) return null;

    return (
        <>
            <div className="flex items-center mt-6">
                <span className='block bg-blueMenu w-1 h-6 ml-4'></span>
                <h4 className="font-IRANYekan-Bold">{theaters.title}</h4>
            </div>
            <div className="mt-8">
                <div className="grid grid-rows-1 grid-cols-2 gap-4">
                    <TheaterCard item={theaters.articles[0]} isMain={true} />
                    {theaters.articles.slice(1, 3).map((item) => (
                        <TheaterCard key={item._id} item={item} isMain={false} />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Theater;
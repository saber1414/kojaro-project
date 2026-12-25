import { Suspense } from "react";
import MobileNavbar from '@/components/modules/Header/MobileNavbar'
import Navbar from '@/components/modules/Header/Navbar'
import SearchBox from '@/components/templates/Search/SearchBox'
import { Metadata } from "next";

type Props = {
    searchParams: Promise<{ q?: string }>
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const { q } = await searchParams;
    const query = q?.trim();

    if (query) {
        return {
            title: `جستوجو "${query}" - کجارو`
        }
    };

    return {
        title: 'جستجو | پربازدیدترین رسانه گردشگری ایران',
    };
};

const Search = () => {
    return (
        <>
            {/* desktop navbar */}
            <div className="w-full pt-4 pb-2 sticky top-0 z-20 bg-white dark:bg-dark hidden lg:block">
                <Navbar />
            </div>
            {/* mobile navbar */}
            <div className="w-full pt-4 pb-4 sticky top-0 z-20 bg-white dark:bg-dark2 shadow block lg:hidden">
                <MobileNavbar />
            </div>
            {/* search box */}
            <Suspense >
                <SearchBox />
            </Suspense>
        </>
    )
}

export default Search;
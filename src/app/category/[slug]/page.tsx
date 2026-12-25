import AdsAbove from '@/components/modules/AdsAbove/AdsAbove'
import Footer from '@/components/modules/Footer/Footer'
import MobileNavbar from '@/components/modules/Header/MobileNavbar'
import Navbar from '@/components/modules/Header/Navbar'
import CategoryList from '@/components/templates/Categories/CategoryList'
import CategorySection from '@/components/templates/Categories/CategorySection'
import HeadCategory from '@/components/templates/Categories/HeadCategory'
import Advertisement from '@/components/templates/Index/Advertisement/Advertisement'
import AdvertisementMobile from '@/components/templates/Index/Advertisement/AdvertisementMobile'
import Special from '@/components/templates/Index/Special/Special'
import { Metadata } from 'next'

type Props = {
    params: Promise<{ slug: string }>
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const url = `${baseUrl}/api/categories/${slug}`;

        const response = await fetch(url, { cache: "no-store" });

        if (!response.ok) {
            console.error("API responded with status:", response.status);
            throw new Error(`HTTP ${response.status}`);
        };

        const data = await response.json();

        if (data.success && data.data?.name) {
            return {
                title: `${data.data.name} - کجارو`,
            };
        };
    } catch (err) {
        console.error('❌ Error in generateMetadata:', err);
    };

    return {
        title: 'دسته بندی | پربازدیدترین رسانه گردشگری ایران',
    };
}

const Category = () => {
    return (
        <>
            <AdsAbove />
            {/* desktop navbar */}
            <div className="w-full pt-4 pb-2 sticky top-0 z-20 bg-white dark:bg-dark hidden lg:block">
                <Navbar />
            </div>
            {/* mobile navbar */}
            <div className="w-full pt-4 pb-4 sticky top-0 z-20 bg-white dark:bg-dark2 shadow block lg:hidden">
                <MobileNavbar />
            </div>
            <HeadCategory />
            <div className="w-full pt-8 pb-2 xl:px-8 lg:px-4 px-2 container">
                <CategoryList />
                <Advertisement />
                <CategorySection />
                <Special />
            </div>
            <div className="block lg:hidden">
                <AdvertisementMobile />
            </div>
            <Footer />
        </>
    )
}

export default Category;
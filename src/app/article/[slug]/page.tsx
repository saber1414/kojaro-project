import AdsAbove from '@/components/modules/AdsAbove/AdsAbove'
import Footer from '@/components/modules/Footer/Footer'
import MobileNavbar from '@/components/modules/Header/MobileNavbar'
import Navbar from '@/components/modules/Header/Navbar'
import ArticleBox from '@/components/templates/Article/Article'
import Special from '@/components/templates/Index/Special/Special'
import { Metadata } from 'next'

type Props = {
    params: Promise<{ slug: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const url = `${baseUrl}/api/articles/${slug}`;
        const res = await fetch(url, { cache: 'no-store', });

        if (!res.ok) {
            console.error('API responded with status:', res.status);
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();

        if (data.success && data.data?.title) {
            return {
                title: `${data.data.title} | پربازدیدترین رسانه گردشگری ایران`,
            };
        }
    } catch (err) {
        console.error('Error in generateMetadata:', err);
    }

    return {
        title: 'مقاله | پربازدیدترین رسانه گردشگری ایران',
    };
};

const Article = () => {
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
            <ArticleBox />
            <Special />
            <Footer />
        </>
    )
}

export default Article;
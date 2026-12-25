import { Suspense } from 'react'
import AdsAbove from '@/components/modules/AdsAbove/AdsAbove'
import Footer from '@/components/modules/Footer/Footer'
import MobileNavbar from '@/components/modules/Header/MobileNavbar'
import Navbar from '@/components/modules/Header/Navbar'
import ArchiveBox from '@/components/templates/Archives/ArchiveBox'
import Loading from '@/components/templates/Loading/Loading'
import { Metadata } from 'next'

export const metadata:Metadata = {
    title: "مرور جدیدترین مطالب کجارو"
}

const Archive = () => {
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
            <Suspense fallback={<Loading />}>
                <ArchiveBox />
            </Suspense>
            <Footer />
        </>
    )
}

export default Archive;
import AdsAbove from '@/components/modules/AdsAbove/AdsAbove'
import MobileNavbar from '@/components/modules/Header/MobileNavbar'
import Navbar from '@/components/modules/Header/Navbar'
import UserPanelBox from '@/components/templates/UserPanel/UserPanel'
import { Metadata } from 'next'

export const metadata:Metadata = {
    title: "پنل کاربری"
};

const userPanel = () => {
    return (
        <>
            <AdsAbove />
            {/* desktop navbar */}
            <div className="w-full pt-4 pb-2 sticky top-0 z-20 bg-white dark:bg-dark hidden lg:block">
                <Navbar />
            </div>
            {/* mobile navbar */}
            <div className="w-full pt-4 pb-4 sticky top-0 z-20 bg-white dark:bg-dark shadow block lg:hidden">
                <MobileNavbar />
            </div>
            <UserPanelBox />
        </>
    )
};

export default userPanel;
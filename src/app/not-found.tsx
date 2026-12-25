"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const NotFound = () => {
    const router = useRouter();
    const [countdown, setCountdown] = useState<number>(10);

    useEffect(() => {
        if (countdown <= 0) {
            router.push("/");
            return;
        }

        const timer = setTimeout(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark px-4 py-10">
            <div className="max-w-2xl w-full text-center">
                <div className="relative mb-8">
                    <h1 className="text-[120px] sm:text-[180px] md:text-[220px] font-IRANYekan-Bold leading-none bg-linear-to-br from-blueMenu via-blue-500 to-purple-600 bg-clip-text text-transparent select-none">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center -z-10">
                        <div className="w-64 h-64 bg-blueMenu/20 rounded-full blur-3xl" />
                    </div>
                </div>
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-blueMenu/10 dark:bg-blueMenu/20 flex items-center justify-center">
                        <svg
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="text-blueMenu"
                        >
                            <path
                                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-IRANYekan-Bold text-gray-800 dark:text-white mb-4">
                    صفحه‌ای که دنبالش بودید پیدا نشد!
                </h2>
                <p className="text-[14px] sm:text-[15px] font-IRANYekan-Light text-gray-500 dark:text-gray-400 mb-8 leading-relaxed max-w-md mx-auto">
                    متأسفانه صفحه‌ای که به دنبال آن هستید حذف شده، نام آن تغییر کرده یا
                    موقتاً در دسترس نیست. لطفاً آدرس را بررسی کنید یا به صفحه اصلی
                    بازگردید.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
                    <Link
                        href="/"
                        className="w-full sm:w-auto px-6 h-12 bg-blueMenu hover:bg-blue-600 text-white text-[14px] font-IRANYekan-Bold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                        <svg
                            width="18"
                            height="18"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM2.5 14V7.707l5.5-5.5 5.5 5.5V14H10v-4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v4z" />
                        </svg>
                        بازگشت به صفحه اصلی
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="w-full sm:w-auto px-6 h-12 bg-white dark:bg-dark2 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-[14px] font-IRANYekan-Bold rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                        <svg
                            width="18"
                            height="18"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path
                                fillRule="evenodd"
                                d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5"
                            />
                        </svg>
                        بازگشت به صفحه قبل
                    </button>
                </div>
                <div className="bg-white dark:bg-dark2 rounded-lg p-4 border border-gray-200 dark:border-gray-700 max-w-md mx-auto">
                    <div className="flex items-center justify-center gap-3">
                        <svg
                            width="18"
                            height="18"
                            fill="currentColor"
                            className="text-blueMenu"
                            viewBox="0 0 16 16"
                        >
                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                        </svg>
                        <p className="text-[13px] font-IRANYekan-Light text-gray-600 dark:text-gray-300">
                            بازگشت خودکار به صفحه اصلی در{" "}
                            <span className="font-IRANYekan-Bold text-blueMenu">
                                {countdown}
                            </span>{" "}
                            ثانیه
                        </p>
                    </div>
                    <div className="mt-3 w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blueMenu rounded-full transition-all duration-1000 ease-linear"
                            style={{ width: `${(countdown / 10) * 100}%` }}
                        />
                    </div>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-[12px] font-IRANYekan-Light text-gray-400 mb-3">
                        شاید به دنبال این صفحات باشید:
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <Link
                            href="/"
                            className="text-[13px] font-IRANYekan-Light text-gray-600 dark:text-gray-400 hover:text-blueMenu dark:hover:text-blueMenu transition-colors px-3 py-1 rounded-md hover:bg-blueMenu/5"
                        >
                            صفحه اصلی
                        </Link>
                        <span className="text-gray-300 dark:text-gray-600">•</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
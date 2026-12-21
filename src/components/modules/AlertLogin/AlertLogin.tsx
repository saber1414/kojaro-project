import Link from 'next/link'

type AlertLoginProps = {
    onClose: () => void;
}

const AlertLogin = ({ onClose }: AlertLoginProps) => {
    return (
        <div
            onClick={onClose}
            className="fixed bg-overview top-0 right-0 left-0 bottom-0 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="absolute top-[30%] right-0 left-0 mx-auto my-0 rounded-sm bg-white 2xl:w-[30%] xl:w-[40%] lg:w-[50%] md:w-[60%] sm:w-[70%] w-[95%]">
                <div className="flex items-center justify-between p-4">
                    <span className='block w-1 h-5 absolute right-0 bg-blueMenu'></span>
                    <span className="font-IRANYekan-Bold">وارد شو یا ثبت‌نام کن</span>
                    <button type="button" className="cursor-pointer">X</button>
                </div>
                <span className="w-full h-px bg-gray-100 block"></span>
                <div className="mt-5 p-4 flex items-center justify-between">
                    <Link href="/signIn" className="font-IRANYekan-Bold bg-dark2 text-white flex items-center justify-center h-12 rounded-full w-1/2">ورود یا ثبت نام</Link>
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer w-1/3 border border-gray-200 h-12 rounded-full flex items-center justify-center">انصراف</button>
                </div>
                <p className="text-[14px] font-IRANYekan-Light p-4">حساب نداری؟ ثبت‌نام چند ثانیه طول می‌کشه و بعدش این‌ها رو داری:</p>
                <div className="flex items-center justify-between p-4 mb-3">
                    <div className="w-38 flex flex-col gap-y-4 items-center">
                        <svg width={"16"} height={"16"} viewBox={"0 0 81 80"} fill={"none"} className={"h-20 w-20"}>
                            <g id={"Frame"} clipPath={"url(#clip0_2982_24132)"}>
                                <g id={"Group"}>
                                    <g id={"Clip path group"}>
                                        <mask id={"mask0_2982_24132"} maskUnits={"userSpaceOnUse"} x={"0"} y={"0"} width={"81"} height={"80"} style={{ "maskType": "luminance" }}>
                                            <g id={"a"}>
                                                <path id={"Vector"} d={"M0.664062 0.000236511H80.6638V80H0.664062V0.000236511Z"} fill={"white"} />
                                            </g>
                                        </mask>
                                        <g mask={"url(#mask0_2982_24132)"}>
                                            <g id={"Group_2"}>
                                                <path id={"Vector_2"} d={"M14.7265 78.4375C21.6113 78.4375 27.2265 72.8222 27.2265 65.9375C27.2265 59.0527 21.6113 53.4376 14.7265 53.4376C7.8417 53.4376 2.22656 59.0527 2.22656 65.9375C2.22656 72.8222 7.8417 78.4375 14.7265 78.4375Z"} fill={"white"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_3"} d={"M66.6015 52.5001C73.4863 52.5001 79.1015 46.885 79.1015 40.0002C79.1015 33.1153 73.4863 27.5002 66.6015 27.5002C59.7167 27.5002 54.1016 33.1153 54.1016 40.0002C54.1016 46.885 59.7167 52.5001 66.6015 52.5001Z"} fill={"white"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_4"} d={"M14.7265 26.5624C21.6113 26.5624 27.2265 20.9471 27.2265 14.0624C27.2265 7.17759 21.6113 1.56245 14.7265 1.56245C7.8417 1.56245 2.22656 7.17759 2.22656 14.0624C2.22656 20.9471 7.8417 26.5624 14.7265 26.5624Z"} fill={"white"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_5"} d={"M75.9764 59.6875H38.4766C36.7578 59.6875 35.3516 61.0938 35.3516 62.8125V69.0625C35.3516 70.7813 36.7578 72.1875 38.4766 72.1875H75.9764C77.6952 72.1875 79.1014 70.7813 79.1014 69.0625V62.8125C79.1014 61.0938 77.6952 59.6875 75.9764 59.6875Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                                <path id={"Vector_6"} d={"M75.9764 7.81242H38.4766C36.7578 7.81242 35.3516 9.21866 35.3516 10.9374V17.1874C35.3516 18.9061 36.7578 20.3124 38.4766 20.3124H75.9764C77.6952 20.3124 79.1014 18.9061 79.1014 17.1874V10.9374C79.1014 9.21866 77.6952 7.81242 75.9764 7.81242Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                                <path id={"Vector_7"} d={"M5.35155 33.7502H42.8514C44.5702 33.7502 45.9764 35.1564 45.9764 36.8752V43.1251C45.9764 44.8439 44.5702 46.2501 42.8514 46.2501H5.35155C3.63265 46.2501 2.22656 44.8439 2.22656 43.1251V36.8752C2.22656 35.1564 3.63265 33.7502 5.35155 33.7502Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                                <path id={"Vector_8"} d={"M14.7259 59.6691C16.9084 59.6691 18.6942 61.4547 18.6942 63.6372V65.6216C18.6942 67.8041 16.9086 69.5897 14.7261 69.5897C12.5436 69.5897 10.7578 67.8041 10.7578 65.6216V63.6372C10.7578 61.4547 12.5434 59.6691 14.7259 59.6691Z"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_9"} d={"M7.78125 76.0344V74.5502C7.78125 72.0402 9.13093 69.8302 11.1403 68.6098M18.3112 68.6098C20.3206 69.8302 21.6703 72.0402 21.6703 74.5502V76.0344"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_10"} d={"M47.4609 65.9375H66.9921"} stroke={"white"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_11"} d={"M66.6009 33.7317C64.4184 33.7317 62.6328 35.5174 62.6328 37.6999V39.6841C62.6328 41.8666 64.4184 43.6523 66.6009 43.6523C68.7836 43.6523 70.5692 41.8666 70.5692 39.6841V37.6999C70.5692 35.5174 68.7836 33.7317 66.6009 33.7317Z"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_12"} d={"M73.5451 50.0967V48.6125C73.5451 46.1025 72.1954 43.8925 70.1862 42.672M63.0153 42.672C61.0059 43.8925 59.6562 46.1026 59.6562 48.6125V50.0967"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_13"} d={"M33.8671 40.0001H14.3359"} stroke={"white"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_14"} d={"M14.7259 7.794C16.9084 7.794 18.6942 9.57962 18.6942 11.7621V13.7465C18.6942 15.929 16.9086 17.7146 14.7261 17.7146C12.5436 17.7146 10.7578 15.929 10.7578 13.7465V11.7621C10.7578 9.57962 12.5434 7.794 14.7259 7.794Z"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_15"} d={"M7.78125 24.1591V22.6748C7.78125 20.1649 9.13093 17.9549 11.1403 16.7344M18.3112 16.7344C20.3206 17.9549 21.6703 20.165 21.6703 22.6748V24.1591"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                                <path id={"Vector_16"} d={"M47.4609 14.0624H66.9921"} stroke={"white"} strokeWidth={"2"} strokeMiterlimit={"22.926"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                            </g>
                                        </g>
                                    </g>
                                </g>
                            </g>
                            <defs>
                                <clipPath id={"clip0_2982_24132"}>
                                    <rect width={"80"} height={"80"} fill={"white"} transform={"translate(0.664062)"} />
                                </clipPath>
                            </defs>
                        </svg>
                        <span className="text-[14px] font-IRANYekan-Light text-center">در جمع کاربران حرفه‌ای کجارو فعالیت کن</span>
                    </div>
                    <div className="w-38 flex flex-col gap-y-4 items-center">
                        <svg width={"16"} height={"16"} viewBox={"0 0 80 80"} fill={"none"} className={"h-20 w-20"}>
                            <g id={"Frame"}>
                                <g id={"Group"}>
                                    <g id={"Vector"}>
                                        <path d={"M28.4762 66.7221L25.0572 66.6997C23.3265 66.6929 21.8036 65.7627 20.9887 64.3697L17.5861 58.5479L11.7643 55.1454C10.1411 54.1977 9.29137 52.4326 9.43215 50.6763L9.39856 44.3432L6.04559 38.4636C5.17934 36.9374 5.25653 35.133 6.0909 33.724L9.39856 27.9236L9.43434 21.1902C9.44075 19.5193 10.3198 17.9668 11.7643 17.1218L17.5862 13.7191L20.9887 7.8974C21.9362 6.27396 23.7015 5.42427 25.4576 5.56521L31.7907 5.53162L37.6703 2.17865C39.1965 1.3124 41.0009 1.38959 42.41 2.22396L48.2101 5.53162L54.9437 5.5674C56.6743 5.57412 58.1973 6.50443 59.0121 7.8974L62.4148 13.7193L68.2365 17.1218C69.8598 18.0693 70.7096 19.8346 70.5687 21.5908L70.6023 27.924L73.9554 33.8036C74.8217 35.3299 74.7445 37.1344 73.91 38.5433L70.6023 44.3437L70.5665 51.0771C70.5596 52.8077 69.6295 54.3307 68.2365 55.1455L62.4146 58.5482L59.0121 64.3699C58.0647 65.9932 56.2995 66.843 54.5432 66.7021L51.5248 66.7222"} fill={"white"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                        <path d={"M28.4762 66.7221L25.0572 66.6997C23.3265 66.6929 21.8036 65.7627 20.9887 64.3697L17.5861 58.5479L11.7643 55.1454C10.1411 54.1977 9.29137 52.4326 9.43215 50.6763L9.39856 44.3432L6.04559 38.4637C5.17934 36.9374 5.25653 35.133 6.0909 33.724L9.39856 27.9236L9.43434 21.1902C9.44075 19.5193 10.3198 17.9668 11.7643 17.1218L17.5862 13.7191L20.9887 7.8974C21.9362 6.27396 23.7015 5.42427 25.4576 5.56521L31.7907 5.53162L37.6703 2.17865C39.1965 1.3124 41.0009 1.38959 42.41 2.22396L48.2101 5.53162L54.9437 5.5674C56.6743 5.57412 58.1973 6.50443 59.0122 7.8974L62.4148 13.7193L68.2365 17.1218C69.8598 18.0693 70.7096 19.8346 70.5687 21.5908L70.6023 27.924L73.9554 33.8036C74.8217 35.3299 74.7445 37.1344 73.91 38.5433L70.6023 44.3436L70.5665 51.0771C70.5596 52.8077 69.6295 54.3307 68.2365 55.1455L62.4147 58.5482L59.0122 64.3699C58.0647 65.9932 56.2995 66.843 54.5432 66.7021L51.5248 66.7222"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.9256"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    </g>
                                    <path id={"Vector_2"} d={"M26.4678 54.9104C26.4678 49.9454 29.7766 45.7159 34.298 44.3177C31.4172 42.4412 29.503 39.1912 29.503 35.5159V27.6496C29.503 23.316 33.0486 19.7705 37.382 19.7705H42.6472C46.9647 19.7705 50.4969 23.3029 50.4969 27.6202V35.516C50.4969 39.1913 48.5825 42.4412 45.7019 44.3179C50.2233 45.716 53.532 49.9455 53.532 54.9105V57.158C60.4316 52.7079 64.9998 44.9541 64.9998 36.1335C64.9998 22.3265 53.8069 11.1337 39.9998 11.1337C26.1928 11.1337 15 22.3265 15 36.1335C15 44.9543 19.5681 52.708 26.4678 57.158V54.9104Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                    <g id={"Vector_3"}>
                                        <path d={"M50.7441 59.4948V78.4376L39.878 70.6888L29.2578 78.4376V59.4948"} fill={"white"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                        <path d={"M50.7441 59.4948V78.4376L39.878 70.6888L29.2578 78.4376V59.4948"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"2.6131"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    </g>
                                    <path id={"Vector_4"} d={"M33.8892 44.4534C29.5791 45.9743 26.4688 50.0966 26.4688 54.9104V57.1581C30.3691 59.6737 35.0145 61.1335 40.0008 61.1334C44.9872 61.1334 49.6325 59.6735 53.5328 57.1579V54.9104C53.5328 50.0966 50.4225 45.9743 46.1122 44.4534"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"2.6131"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    <path id={"Vector_5"} d={"M39.9992 46.866V60.28M30.3555 31.7286H33.1733C35.9889 31.7286 38.2927 29.4249 38.2927 26.6093C38.2927 29.425 40.5966 31.7286 43.412 31.7286H49.6428"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"2.6131"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    <path id={"Vector_6"} d={"M37.3831 19.7704H42.6481C46.9656 19.7704 50.498 23.3027 50.498 27.6202V35.5157C50.498 41.289 45.7744 46.0127 40.0009 46.0127C34.2277 46.0127 29.5039 41.2891 29.5039 35.5157V27.6494C29.5041 23.3159 33.0495 19.7704 37.3831 19.7704Z"} stroke={"#686869"} fillRule={"evenodd"} clipRule={"evenodd"} strokeWidth={"2"} strokeMiterlimit={"22.9256"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                </g>
                            </g>
                        </svg>
                        <span className="text-[14px] font-IRANYekan-Light text-center">حساب کاربری ویژه خودتو بساز و به اشتراک بزار</span>
                    </div>
                    <div className="w-38 flex flex-col gap-y-4 items-center">
                        <svg width={"16"} height={"16"} viewBox={"0 0 81 80"} fill={"none"} className={"h-20 w-20"}>
                            <g id={"Frame"} clipPath={"url(#clip0_2982_24113)"}>
                                <g id={"Group"}>
                                    <g id={"Vector"}>
                                        <path d={"M72.0414 57.5369V11.3034C72.0414 7.79592 69.1716 4.92639 65.6645 4.92639H8.27156C4.76406 4.92639 1.89453 7.79608 1.89453 11.3034V62.3194C1.89453 65.8265 4.76406 68.6962 8.27156 68.6962H50.0413"} fill={"white"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                        <path d={"M72.0414 57.5369V11.3034C72.0414 7.79592 69.1716 4.92639 65.6645 4.92639H8.27156C4.76406 4.92639 1.89453 7.79608 1.89453 11.3034V62.3194C1.89453 65.8265 4.76406 68.6962 8.27156 68.6962H50.0413"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.9256"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    </g>
                                    <path id={"Vector_2"} d={"M18.7123 39.424C18.7123 41.222 19.7948 42.767 21.3436 43.4432C17.3409 44.2554 14.3281 47.7939 14.3281 52.0362V53.7101H31.865V52.0362C31.865 47.7939 28.8522 44.2554 24.8495 43.4432C26.3983 42.7668 27.4808 41.222 27.4808 39.424C27.4808 37.0026 25.518 35.0398 23.0967 35.0398C20.6753 35.04 18.7123 37.0028 18.7123 39.424Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                    <path id={"Vector_3"} d={"M2.69141 19.2746H22.6195C26.5653 19.2746 29.7936 16.0464 29.7936 12.1006H71.2441M8.27109 12.1006H8.27234M15.4452 12.1006H15.4464M22.6192 12.1006H22.6205M54.5841 26.4486H44.3011M64.867 33.4634H44.3011M37.127 61.5221H9.06828M9.06828 26.4487H37.127V54.5075H9.06828V26.4487Z"} stroke={"#686869"} strokeWidth={"2"} strokeMiterlimit={"22.9256"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                    <path id={"Vector_4"} d={"M58.8086 47.9714V75.0736H73.9539C77.4614 75.0736 80.3309 72.2041 80.3309 68.6966V59.131C80.3309 57.3772 78.8961 55.9425 77.1425 55.9425H66.7798V54.3485C66.7798 50.8411 63.9102 47.9714 60.4028 47.9714H58.8086Z"} fill={"#CCE7FE"} fillRule={"evenodd"} clipRule={"evenodd"} />
                                    <path id={"Vector_5"} d={"M50.8398 59.1311H58.8111V75.0736H50.8398V59.1311Z"} fill={"white"} stroke={"#686869"} fillRule={"evenodd"} clipRule={"evenodd"} strokeWidth={"2"} strokeMiterlimit={"22.9256"} strokeLinecap={"round"} strokeLinejoin={"round"} />
                                </g>
                            </g>
                            <defs>
                                <clipPath id={"clip0_2982_24113"}>
                                    <rect width={"80"} height={"80"} fill={"white"} transform={"translate(0.332031)"} />
                                </clipPath>
                            </defs>
                        </svg>
                        <span className="text-[14px] font-IRANYekan-Light text-center">نویسنده و دسته مطالب مورد علاقت رو دنبال کن</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AlertLogin;
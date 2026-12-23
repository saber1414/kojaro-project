"use client"
import { getCurrentUser } from '@/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { updateProfile } from '@/features/users/users';
import { getImageSrc } from '@/utils/getImageSrc';
import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

const profileImage = [
    "/images/profile01.webp",
    "/images/profile02.webp",
    "/images/profile03.webp",
    "/images/profile04.png",
    "/images/profile05.png",
    "/images/profile06.png",
    "/images/profile07.png",
    "/images/profile08.png",
    "/images/profile09.png",
    "/images/profile10.png",
    "/images/profile12.png",
    "/images/profile13.png",
    "/images/profile14.png",
    "/images/profile15.png",
    "/images/profile16.png",
    "/images/profile17.png",
    "/images/profile18.png",
    "/images/profile19.png",
    "/images/profile20.png",
    "/images/profile21.png",
    "/images/profile22.png",
    "/images/profile23.png",
    "/images/profile24.png",
    "/images/profile26.png",
    "/images/profile27.png",
    "/images/profile28.png",
    "/images/profile29.png",
    "/images/profile30.png",
    "/images/profile31.png",
    "/images/profile32.png",
    "/images/profile33.png",
    "/images/profile34.png",
    "/images/profile35.png",
    "/images/profile36.png",
    "/images/profile37.png",
    "/images/profile38.png",
    "/images/profile39.png",
    "/images/profile40.png",
    "/images/profile41.png",
    "/images/profile42.png",
    "/images/profile43.png",
    "/images/profile44.png",
    "/images/profile45.png",
];

const SupplementaryInfo = () => {
    const dispatch = useAppDispatch();
    const { isLoading, user } = useAppSelector(state => state.auth);

    const [showProfile, setShowPrifile] = useState<boolean>(false);
    const [imagePreview, setImagePrview] = useState<string | null>(null);
    const [profile, setProfile] = useState<File | null>(null);
    const [bio, setBio] = useState<string | null>(user?.bio ?? null);
    const [avatarType, setAvatarType] = useState<"upload" | "preset" | "none">("none");
    const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
    const [loading, setLodaing] = useState<boolean>(false);

    useEffect(() => {
        if (user?.bio !== undefined) {
            setBio(user.bio ?? "");
        }
    }, [user?.bio]);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;

        const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/svg+xml", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
            toast.error("فرمت عکس معتبر نیست");
            return
        };
        if (file.size > 5 * 1024 * 1024) {
            toast.error("حجم عکس بیشتر از حدامجاز");
            return
        };
        setImagePrview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(file)
        });
        setProfile(file);
        setAvatarType("upload");
        setSelectedPreset(null);
    }, []);

    const { getInputProps, getRootProps } = useDropzone({
        onDrop,
        accept: { "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"] },
        multiple: false,
        maxFiles: 1
    });

    const removeImage = () => {
        setImagePrview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return null
        });
        setProfile(null);
        setSelectedPreset(null);
        setAvatarType("none");
    };

    const selectPreset = (image: string) => {
        setSelectedPreset(image);
        setAvatarType("preset");
        setImagePrview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return null
        })
        setProfile(null)
    }

    const handleSubmit = async () => {
        setLodaing(true)
        try {
            const formData = new FormData();
            if (bio !== null) formData.append("bio", bio);
            if (avatarType === "upload" && profile) {
                formData.append("image", profile)
            } else if (avatarType === "preset" && selectedPreset) {
                const res = await fetch(selectedPreset);
                const blob = await res.blob();
                const ext = selectedPreset.split(".").pop() || "png";
                const file = new File([blob], `avatar.${ext}`, { type: blob.type });
                formData.append("image", file);
            }

            await dispatch(updateProfile(formData)).unwrap();
            toast.success("اطلاعات با موفقیت ذخیره شد");
            dispatch(getCurrentUser());
        } catch (err: any) {
            toast.error(err)
            return
        } finally {
            setLodaing(false)
        }
    }

    return (
        <>
            <div className="w-full pt-8 pb-2 xl:px-8 lg:px-4 px-2 container">
                <div className="bg-white dark:bg-dark2 dark:shadow-none shadow shadow-gray-200 p-4 rounded-sm">
                    <div className="flex items-center">
                        <span className="block bg-blueMenu w-1 h-6 ml-4"></span>
                        <h4 className="font-IRANYekan-Bold md:text-[18px]">تصویر کاربری</h4>
                    </div>
                    <div className="mt-5">
                        {/* Desired image */}
                        <div className="w-219 flex items-center justify-between mb-5">
                            <span className='text-[14px] font-IRANYekan-Bold'>تصویر دلخواه</span>
                            <label className='flex items-center justify-start w-150 gap-x-4'>
                                <input {...getInputProps()} />
                                <label {...getRootProps()} htmlFor='desired-image'>
                                    <div className='w-12 h-12 border border-blueMenu rounded-full flex items-center justify-center cursor-pointer'>
                                        <svg className='fill-blueMenu' width="12" height="12" viewBox="0 0 256 256"><path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z"></path></svg>
                                    </div>
                                </label>
                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className='cursor-pointer'>
                                    <svg className='fill-red-400' width="16" height="16" viewBox="0 0 256 256"><path d="M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z"></path></svg>
                                </button>
                            </label>
                        </div>
                        {/* Your exclusive image */}
                        <div className="w-219 flex items-center justify-between mb-5">
                            <span className='text-[14px] font-IRANYekan-Bold'>تصویر اختصاصی شما</span>
                            {
                                profile ? (
                                    <div className="flex items-center justify-start w-150 gap-x-4">
                                        <div className='w-12 h-12 border border-blueMenu rounded-full flex items-center justify-center cursor-pointer'>
                                            <img src={imagePreview!} alt="prfile image" className='w-10 h-10 rounded-full bg-cover' />
                                        </div>
                                        <button type="button">
                                            <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z"></path></svg>
                                        </button>
                                    </div>
                                ) : selectedPreset ? (
                                    <div className="flex items-center justify-start w-150 gap-x-4">
                                        <div className='w-12 h-12 border border-blueMenu rounded-full flex items-center justify-center cursor-pointer'>
                                            <img src={selectedPreset} alt="prfile image" className='w-10 h-10 bg-cover rounded-full' />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => { setSelectedPreset(null); setAvatarType("none"); }}
                                        >
                                            <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z"></path></svg>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-start w-150 gap-x-4">
                                        <div className='w-12 h-12 border border-blueMenu rounded-full flex items-center justify-center cursor-pointer'>
                                            <img src={getImageSrc(user?.image)} alt="prfile image" className='w-10 h-10 bg-cover rounded-full' />
                                        </div>
                                        <button type="button">
                                            <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z"></path></svg>
                                        </button>
                                    </div>
                                )
                            }
                        </div>
                        {/* Available options */}
                        <div className="w-219 flex items-center justify-between mb-5">
                            <span className='text-[14px] font-IRANYekan-Bold'>گزینه‌های موجود</span>
                            <div className="flex items-center justify-start w-150 gap-x-4">
                                <div className='w-12 h-12 border border-blueMenu rounded-full flex items-center justify-center cursor-pointer'>
                                    <img src={selectedPreset ?? "/images/profile10.png"} alt="prfile image" className='w-10 h-10 bg-cover' />
                                </div>
                                <button onClick={() => setShowPrifile(prev => !prev)} type="button" className='cursor-pointer'>
                                    {
                                        showProfile ? (
                                            <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"></path></svg>
                                        ) : (
                                            <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"></path></svg>
                                        )
                                    }
                                </button>
                            </div>
                        </div>
                        <div className={`mt-5 ${showProfile ? "flex" : "hidden"} transition-all ease-in-out items-center justify-center gap-4 flex-wrap mb-5`}>
                            {
                                profileImage.map((image) => {
                                    const isSelected = selectedPreset === image;
                                    return (
                                        <button
                                            type="button"
                                            key={image}
                                            onClick={() => selectPreset(image)}
                                            className={`w-12 h-12 border-2 rounded-full flex items-center justify-center cursor-pointer ${isSelected ? "border-blueMenu" : "border-gray-300"
                                                }`}
                                        >
                                            <img src={image} alt="profile image" className='w-10 h-10' />
                                        </button>
                                    );
                                })
                            }
                        </div>
                        {/* Cover image */}
                        <div className="w-219 flex items-center justify-between">
                            <span className='text-[14px] font-IRANYekan-Bold'>تصویر کاور</span>
                            <div className="flex items-center justify-start w-150 gap-x-4">
                                <div>
                                    <img src="/images/cove01.jpg" className='w-91.25 h-18.25' alt="cover image" />
                                    <span className='text-[13px] text-gray-500'>اندازه توصیه شده : 384 × 1920</span>
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <label>
                                        <input type="file" name="cover-file" id="cover-file" className='hidden' />
                                        <label htmlFor="cover-file">
                                            <div className='cursor-pointer'>
                                                <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M160,88a16,16,0,1,1,16,16A16,16,0,0,1,160,88Zm76-32V160a20,20,0,0,1-20,20H204v20a20,20,0,0,1-20,20H40a20,20,0,0,1-20-20V88A20,20,0,0,1,40,68H60V56A20,20,0,0,1,80,36H216A20,20,0,0,1,236,56ZM180,180H80a20,20,0,0,1-20-20V92H44V196H180Zm-21.66-24L124,121.66,89.66,156ZM212,60H84v67.72l25.86-25.86a20,20,0,0,1,28.28,0L192.28,156H212Z"></path></svg>
                                            </div>
                                        </label>
                                    </label>
                                    <button type="button" className='cursor-pointer'>
                                        <svg width="16" height="16" fill="#9696a0" viewBox="0 0 256 256"><path d="M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Introduction */}
                    <div className="mt-10">
                        <div className="flex items-center">
                            <span className="block bg-blueMenu w-1 h-6 ml-4"></span>
                            <h4 className="font-IRANYekan-Bold md:text-[18px]">معرفی</h4>
                        </div>
                        <div className="flex mt-5 justify-between">
                            <span className='text-[14px] font-IRANYekan-bold'>درباره من</span>
                            <div className="flex gap-x-2 w-300">
                                <textarea
                                    name="bio"
                                    value={bio ?? ""}
                                    onChange={(e) => setBio(e.target.value)}
                                    className='w-91.25 h-32 border bordr-gray-200 rounded-sm pr-2npm pt-2 pr-2 text-[14px]'></textarea>
                                <p className='text-[13px] text-dark2'>در ۷۰ کلمه خودتان را معرفی کنید. این متن در پروفایل شما به سایر کاربران نمایش داده می‌شود.</p>
                            </div>
                        </div>
                    </div>
                    <span className='block w-full h-px bg-gray-200 my-4'></span>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={loading}
                        className='mt-10 mb-5 cursor-pointer w-31 h-8 flex items-center justify-center text-[13px] bg-dark2 text-white rounded-full px-4 disabled:cursor-no-drop disabled:opacity-50'>
                        {
                            loading ? <div className="dots"></div> : "اعمال تغییرات"
                        }
                    </button>
                </div>
            </div>
        </>
    )
}

export default SupplementaryInfo;
"use client";
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { editReels } from '@/features/reels/reels';
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

type EditReelProps = {
    _id: string;
    onClose: () => void;
    onSuccess: () => void;
};

const MAX_VIDEO_SIZE = 100 * 1024 * 1024;
const MAX_POSTER_SIZE = 5 * 1024 * 1024;

const ALLOWED_VIDEO_TYPES = [
    "video/mp4", "video/webm", "video/ogg",
    "video/quicktime", "video/x-matroska",
];
const ALLOWED_IMAGE_TYPES = [
    "image/jpeg", "image/png", "image/webp", "image/jpg",
];

const getFullUrl = (url: string | null) => {
    if (!url) return null;
    if (url.startsWith("http") || url.startsWith("blob:")) return url;
    return `${process.env.NEXT_PUBLIC_API_URL || ""}${url}`;
};

const EditReel = ({ _id, onClose, onSuccess }: EditReelProps) => {
    const dispatch = useAppDispatch();
    const { isUpdated, reels } = useAppSelector(state => state.reels);

    const [title, setTitle] = useState<string>("");
    const [preview, setPreview] = useState<string | null>(null);
    const [reel, setReel] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number>(0);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState<boolean>(false);
    const [previewPoster, setPreviewPoster] = useState<string | null>(null);
    const [poster, setPoster] = useState<File | null>(null);
    const [posterError, setPosterError] = useState<string | null>(null);
    const [removedPoster, setRemovedPoster] = useState<boolean>(false);
    const [removedVideo, setRemovedVideo] = useState<boolean>(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    const selectedReel = useMemo(
        () => reels.find((reel) => reel._id === _id),
        [reels, _id]
    );

    useEffect(() => {
        if (selectedReel) {
            setTitle(selectedReel.title || "");
            setPreview(getFullUrl(selectedReel.reels));
            setPreviewPoster(getFullUrl(selectedReel.poster));
        }
    }, [selectedReel]);

    const onDropVideo = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;

        if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
            toast.error("فرمت انتخابی پشتیبانی نمی شود");
            setError("فرمت انتخابی پشتیبانی نمی شود");
            return;
        }
        if (file.size > MAX_VIDEO_SIZE) {
            toast.error("حجم فایل بیشتر از حد مجاز می باشد");
            setError("حجم فایل بیشتر از حد مجاز می باشد");
            return;
        }

        setError(null);
        setRemovedVideo(false);
        setPreview(prev => {
            if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
            return URL.createObjectURL(file);
        });
        setReel(file);
    }, []);

    const removeVideo = () => {
        setPreview(prev => {
            if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
            return null;
        });

        if (!reel && selectedReel?.reels) {
            setRemovedVideo(true);
        };
        setReel(null);
    };

    const { getRootProps: getVideoRootProps, getInputProps: getVideoInputProps } =
        useDropzone({
            onDrop: onDropVideo,
            maxFiles: 1,
            multiple: false,
            accept: { "video/*": [".webm", ".ogg", ".quicktime", ".x-matroska", ".mp4"] },
        });

    const onDropPoster = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;

        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
            toast.error("فرمت پوستر پشتیبانی نمی شود");
            setPosterError("فرمت پوستر پشتیبانی نمی شود");
            return;
        }
        if (file.size > MAX_POSTER_SIZE) {
            toast.error("حجم پوستر بیشتر از ۵ مگابایت می باشد");
            setPosterError("حجم پوستر بیشتر از ۵ مگابایت می باشد");
            return;
        }

        setPosterError(null);
        setRemovedPoster(false);
        setPreviewPoster(prev => {
            if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
            return URL.createObjectURL(file);
        });
        setPoster(file);
    }, []);

    const removePoster = () => {
        setPreviewPoster(prev => {
            if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
            return null;
        });
        if (!poster && selectedReel?.poster) {
            setRemovedPoster(true);
        }
        setPoster(null);
    };

    const { getRootProps: getPosterRootProps, getInputProps: getPosterInputProps } =
        useDropzone({
            onDrop: onDropPoster,
            maxFiles: 1,
            multiple: false,
            accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp"] },
        });

    const submitFormHandle = async (e: FormEvent) => {
        e.preventDefault();
        setUploadError(null);
        setError(null);
        setPosterError(null);
        setIsUploading(true);
        setUploadProgress(0);

        if (!title.trim()) {
            setError("عنوان ریلز الزامی می باشد");
            toast.error("عنوان الزامی می باشد");
            setIsUploading(false);
            return;
        };

        if (!reel && !selectedReel?.reels) {
            setError("فایل ریلز الزامی است");
            toast.error("ویدیو را انتخاب کنید");
            setIsUploading(false);
            return;
        };

        if (!poster && !selectedReel?.poster) {
            setPosterError("پوستر ریلز الزامی است");
            toast.error("پوستر را انتخاب کنید");
            setIsUploading(false);
            return;
        };

        abortControllerRef.current = new AbortController();

        try {
            const formData = new FormData();
            formData.append("title", title);

            if (reel) formData.append("reels", reel);
            if (poster) formData.append("poster", poster);
            if (removedVideo) formData.append("removeReel", "true");
            if (removedPoster) formData.append("removePoster", "true");

            await dispatch(
                editReels({
                    _id,
                    formData,
                    onProgress: (percent: number) => setUploadProgress(percent),
                })
            ).unwrap();

            toast.success("ریلز با موفقیت ویرایش شد");
            onSuccess();
            onClose();
        } catch (err: any) {
            const message =
                typeof err === "string"
                    ? err
                    : err?.message || "خطا در ویرایش ریلز";
            setUploadError(message);
            toast.error(message);
        } finally {
            setIsUploading(false);
        }
    };

    const retryUpload = () => {
        setUploadError(null);
        setUploadProgress(0);
        submitFormHandle({ preventDefault: () => {} } as FormEvent);
    };

    const cancelUpload = () => {
        abortControllerRef.current?.abort();
        setIsUploading(false);
        setUploadProgress(0);
        setUploadError(null);
    };

    return (
        <div onClick={onClose} className="fixed bg-overview inset-0 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="2xl:w-[50%] xl:w-[50%] lg:w-[50%] dark:bg-dark md:w-[60%] sm:w-[70%] rounded-sm w-[95%] absolute top-[10%] right-0 left-0 mx-auto my-0 bg-white flex flex-col overflow-hidden max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                        <span className="block bg-blueMenu w-1 h-6 ml-4"></span>
                        <p className="font-IRANYekan-Bold">ویرایش ریلز</p>
                    </div>
                    <button type="button" onClick={onClose} className="cursor-pointer ml-4">
                        <svg width="20" height="20" fill="currentColor" className="bi bi-x-circle" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                        </svg>
                    </button>
                </div>
                <span className="block my-5 bg-gray-100 w-full h-px"></span>
                <div>
                    <form onSubmit={submitFormHandle} className="mx-4">
                        <div className="flex flex-col gap-y-2 mb-2">
                            <label>عنوان</label>
                            <input
                                type="text"
                                name="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="عنوان ریلز"
                                className="text-[14px] dark:bg-dark2 dark:text-white pr-2 h-10 placeholder:text-[13px] rounded-md bg-gray-100"
                            />
                        </div>
                        {error && <small className="text-red-500 mb-2 block">{error}</small>}
                        <div className="border border-dashed dark:bg-dark2 border-dark2 rounded-md mb-4 flex flex-col items-center justify-center">
                            {!previewPoster ? (
                                <>
                                    <h4 className="py-4">پوستر</h4>
                                    <span className="text-[13px] font-IRANYekan-Light block mb-2">
                                        توجه: حجم پوستر نباید بیشتر از{" "}
                                        <span className="text-red-500">5 مگابایت</span> باشد
                                    </span>
                                    <div {...getPosterRootProps()} className="my-4 w-full">
                                        <input {...getPosterInputProps()} />
                                        <div className="w-1/2 h-12 text-white text-[14px] rounded-full flex items-center justify-center cursor-pointer bg-dark2 my-0 mx-auto">
                                            پوستر ریلز 🎞️
                                        </div>
                                    </div>
                                    {posterError && (
                                        <small className="text-red-500 mb-2 block">{posterError}</small>
                                    )}
                                </>
                            ) : (
                                <div className="w-full p-4">
                                    <img
                                        src={previewPoster}
                                        alt="poster preview"
                                        className="w-full max-h-64 object-cover rounded-md"
                                    />
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="text-[13px] truncate">
                                            {poster
                                                ? `نام فایل: ${poster.name} (${Math.round(poster.size / 1024)} KB)`
                                                : "پوستر فعلی (برای تغییر، فایل جدید آپلود کنید)"}
                                        </span>
                                        <button
                                            title="حذف پوستر"
                                            type="button"
                                            onClick={removePoster}
                                            className="cursor-pointer">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash-fill fill-red-500" viewBox="0 0 16 16">
                                                <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="border dark:bg-dark2 border-dashed border-dark2 rounded-md mb-4 flex flex-col items-center justify-center">
                            {!preview ? (
                                <>
                                    <h4 className="py-4">ویدیوت رو آپلود کن 📽️</h4>
                                    <span className="text-[13px] font-IRANYekan-Light block mb-2">
                                        توجه: حجم ریلز نباید بیشتر از ۱۰۰ مگابایت باشد.
                                    </span>
                                    <div {...getVideoRootProps()} className="my-4 w-full">
                                        <input {...getVideoInputProps()} />
                                        <div className="w-1/2 h-12 text-white text-[14px] rounded-full flex items-center justify-center cursor-pointer bg-dark2 my-0 mx-auto">
                                            آپلود ریلز
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="w-full p-4">
                                    <video src={preview} controls className="w-full max-h-64 rounded-md" />
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="text-[13px] truncate">
                                            {reel ? `نام فایل: ${reel.name}` : "ویدیو فعلی"}
                                        </span>
                                        <button
                                            title="حذف ریلز"
                                            type="button"
                                            onClick={removeVideo}
                                            className="cursor-pointer">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash-fill fill-red-500" viewBox="0 0 16 16">
                                                <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        {isUploading && (
                            <div className="my-5 gap-x-4 w-full">
                                <span className="text-[14px] font-IRANYekan-Light block w-20">درحال آپلود:</span>
                                <div className="w-full">
                                    <div className="flex items-center gap-x-4">
                                        <div className="w-full h-2 rounded-full bg-gray-200">
                                            <div
                                                className="h-full rounded-full bg-green-1 transition-all"
                                                style={{ width: `${uploadProgress}%` }}
                                            />
                                        </div>
                                        <button type="button" onClick={cancelUpload} className="cursor-pointer">
                                            <svg width="20" height="20" fill="currentColor" className="bi bi-x fill-dark2" viewBox="0 0 16 16">
                                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                                            </svg>
                                        </button>
                                    </div>
                                    <span className="text-[14px] font-IRANYekan-Light block mt-2">
                                        {reel ? `نام فایل: ${reel.name}` : "آپلود پوستر"} - {uploadProgress}%
                                    </span>
                                </div>
                            </div>
                        )}

                        {uploadError && !isUploading && (
                            <div className="my-5 flex items-center justify-between bg-red-50 p-3 rounded-md">
                                <span className="text-[13px] text-red-600">{uploadError}</span>
                                <button type="button" onClick={retryUpload} className="cursor-pointer text-blueMenu text-[13px]">
                                    تلاش مجدد
                                </button>
                            </div>
                        )}
                        <div className="my-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={isUploading || isUpdated}
                                className="w-1/4 h-10 text-white cursor-pointer bg-blueMenu text-[13px] rounded-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                                {isUploading ? "در حال آپلود..." : "ذخیره تغییرات"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditReel;
"use client"
import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { editReels } from '@/features/reels/reels';
import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

type EditReelProps = {
    _id: string;
    onClose: () => void;
    onSuccess: () => void;
}

const EditReel = ({ _id, onClose, onSuccess, }: EditReelProps) => {
    const dispatch = useAppDispatch();
    const { isUpdated, reels } = useAppSelector(state => state.reels);
    const [title, setTitle] = useState<string>("");
    const [privew, setPrivew] = useState<string | null>(null);
    const [reel, setReel] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number>(0);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState<boolean>(false);

    const selectedReel = useMemo(() => {
        return reels.find((reel) => reel._id === _id)
    }, [reels]);

    useEffect(() => {
        if (selectedReel) {
            setTitle(selectedReel.title || "");
            setPrivew(selectedReel.reels || null)
        }
    }, [selectedReel]);

    console.log(selectedReel)

    const onDrop = useCallback((acceptedFile: File[]) => {
        const file = acceptedFile[0];
        if (!file) return null;

        const allowedTypes = ["video/mp4", "video/webm", "video/ogg", "video/quicktime", "video/x-matroska"];
        if (!allowedTypes.includes(file.type)) {
            toast.error("فرمت انتخابی پشتیبانی نمی شود");
            setError("فرمت انتخابی پشتیبانی نمی شود")
            return
        };

        if (file.size > 100 * 1024 * 1024) {
            toast.error("حجم فایل بیشتر از حدمجاز می باشد")
            setError("حجم فایل بیشتر از حدمجاز می باشد")
            return
        };

        setPrivew((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(file)
        });
        setReel(file);
    }, []);

    const { getRootProps, getInputProps } = useDropzone({
        onDrop,
        accept: { "video/*": [".mp4", ".webm", ".ogg", ".quicktime", ".x-matroska"] },
        multiple: false
    });

    const removeFile = () => {
        setPrivew((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return null
        });
        setReel(null)
    };

    const submitFormHandle = async (e: FormEvent) => {
        e.preventDefault();
        setUploadError(null);
        setError(null);
        setIsUploading(true);
        setUploadProgress(0);

        if (!title.trim()) {
            setError("عنوان ریلز الزامی می باشد");
            toast.error("عنوان الزامی می باشد");
            setIsUploading(false)
            return;
        };

        const formData = new FormData();
        formData.append("title", title);
        if (reel) formData.append("reels", reel);

        try {
            await dispatch(editReels({
                _id,
                formData,
                onProgress: (percent) => setUploadProgress(percent)
            })).unwrap(),
                toast.success("ریلز با موفقیت آپلود شد");
            setTitle("");
            removeFile();
            onSuccess();
            onClose();
        } catch (err: any) {
            toast.error(err)
            return
        }
    };

    const retryUpload = () => {
        setUploadError(null);
        setUploadProgress(0);
        submitFormHandle({ preventDefault: () => { } } as FormEvent)
    };

    const cancelUpload = () => {
        setIsUploading(false);
        setUploadProgress(0);
        setUploadError(null);
    };

    return (
        <div
            onClick={onClose}
            className="fixed bg-overview top-0 right-0 left-0 bottom-0 z-50">
            <div
                onClick={(e) => e.stopPropagation()}
                className="2xl:w-[50%] xl:w-[50%] lg:w-[50%] md:w-[60%] sm:w-[70%] rounded-sm w-[95%] absolute top-0 right-0 left-0 mx-auto my-0 bg-white flex flex-col overflow-hidden">
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center">
                        <span className="block bg-blueMenu w-1 h-6 ml-4"></span>
                        <p className="font-IRANYekan-Bold">ویرایش ریلز</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer ml-4">
                        <svg width={"20"} height={"20"} fill={"currentColor"} className={"bi bi-x-circle"} viewBox={"0 0 16 16"}>
                            <path d={"M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"} />
                            <path d={"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"} />
                        </svg>
                    </button>
                </div>
                <span className="block my-5 bg-gray-100 w-full h-px"></span>
                <div>
                    <form onSubmit={submitFormHandle} className="mx-4">
                        <div className="flex flex-col gap-y-2 mb-4">
                            <label>عنوان</label>
                            <input
                                type="text"
                                name="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="عنوان ریلز"
                                className="text-[14px] pr-2 h-10 placeholder:text-[13px] rounded-md bg-gray-100" />
                            {error && <small className="text-red-500 mb-2 block">{error}</small>}
                        </div>
                        <div className="border border-dashed border-dark2 rounded-md mb-4 flex flex-col items-center justify-center">
                            <svg width={"32"} height={"32"} fill={"currentColor"} className={"bi bi-camera-video mt-4"} viewBox={"0 0 16 16"}>
                                <path fillRule={"evenodd"} d={"M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"} />
                            </svg>
                            <h4 className="py-4">ویدیوت رو آپلود کن 📽️</h4>
                            <span className="text-[13px] font-IRANYekan-Light block mb-2">توجه: حجم ریلز نباید بیشتر از 100 ماگابایت باشد.</span>
                            <div className="w-full p-4">
                                <video src={privew!} controls className="w-full max-h-64 rounded-md" />
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-[13px] truncate">نام فایل: {reel?.name}</span>
                                    <button
                                        title="حذف ریلز"
                                        type="button"
                                        onClick={removeFile}
                                        className="cursor-pointer">
                                        <svg
                                            xmlns='http://www.w3.org/2000/svg'
                                            width='16'
                                            height='16'
                                            fill='currentColor'
                                            className='bi bi-trash-fill fill-red-500'
                                            viewBox='0 0 16 16'
                                        >
                                            <path d='M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0'></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <label
                                htmlFor="video-reel"
                                className="my-4 w-full"
                                {...getRootProps()}
                            >
                                <input {...getInputProps()} />
                                <div className="w-1/2 h-12 text-white text-[14px] rounded-full flex items-center justify-center cursor-pointer bg-dark2 my-0 mx-auto">
                                    آپلود ریلز
                                </div>
                            </label>
                        </div>
                        {
                            isUploading && (
                                <div className="my-5  gap-x-4 w-full">
                                    <span className="text-[14px] font-IRANYekan-Light block w-20">درحال آپلود:</span>
                                    <div className="w-full">
                                        <div className="flex items-center gap-x-4">
                                            <div className="w-full h-2 rounded-full bg-gray-200">
                                                <div
                                                    className="h-full rounded-full bg-green-1"
                                                    style={{ width: `${uploadProgress}%` }}
                                                ></div>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={retryUpload}
                                                className="cursor-pointer hidden">
                                                <svg width={"20"} height={"20"} fill={"currentColor"} className={"bi bi-arrow-clockwise fill-dark2"} viewBox={"0 0 16 16"}>
                                                    <path fillRule={"evenodd"} d={"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"} />
                                                    <path d={"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"} />
                                                </svg>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={cancelUpload}
                                                className="cursor-pointer">
                                                <svg width={"20"} height={"20"} fill={"currentColor"} className={"bi bi-x fill-dark2"} viewBox={"0 0 16 16"}>
                                                    <path d={"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"} />
                                                </svg>
                                            </button>
                                        </div>
                                        <span className="text-[14px] font-IRANYekan-Light block mt-2">
                                            نام فایل: {reel?.name} - {uploadProgress}%
                                        </span>
                                    </div>
                                </div>
                            )
                        }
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
                                disabled={isUpdated}
                                className="w-1/4 h-10 text-white cursor-pointer bg-blueMenu text-[13px] rounded-md flex items-center justify-center disabled:cursor-no-drop disabled:opacity-50">
                                {isUpdated ? <div className="dots"></div> : "آپلود فایل"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default EditReel;
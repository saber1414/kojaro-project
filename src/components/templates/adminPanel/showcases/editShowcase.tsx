import { useAppDispatch, useAppSelector } from '@/features/hooks';
import { fetchShowcases, updateShowcase } from '@/features/showcases/showcases';
import React, { FormEvent, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast';

type EditShowcaseProps = {
    _id: string;
    onClose: () => void;
}

const EditShowcase = ({ onClose, _id }: EditShowcaseProps) => {
    const dispatch = useAppDispatch();
    const { isUpdating, showcases } = useAppSelector(state => state.showcases);

    const [form, setForm] = useState({
        title: "",
        slug: "",
        description: "",
        order: ""
    });
    const [error, setError] = useState({
        title: "",
        slug: "",
        order: ""
    });

    const inputChangeHandel = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }))
    };

    const showcasesItem = useMemo(() => {
        return showcases.find((showcase) => showcase._id === _id)
    }, [showcases, _id]);

    useEffect(() => {
        if(showcasesItem) {
            setForm({
                title: showcasesItem.title,
                slug: showcasesItem.slug,
                order: String(showcasesItem.order),
                description: showcasesItem.description
            })
        }
    }, [showcasesItem]);

    const submitFormHandle = async (e: FormEvent) => {
        e.preventDefault();
        const errorMessage = {
            title: form.title ? "" : "عنوان الزامی می باشد",
            slug: form.slug ? "" : "مسیر الزامی می باشد",
            order: form.order ? "" : "ردیف لیست الزامی می باشد"
        };
        setError(errorMessage);
        const hasError = Object.values(errorMessage).some((message) => message !== "");
        if (hasError) {
            toast.error("فیلدها را پر کنید");
            return
        };

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("slug", form.slug);
        formData.append("description", form.description);
        formData.append("order", form.order);

        try {
            await dispatch(updateShowcase({_id, formData})).unwrap();
            dispatch(fetchShowcases({}));
            setForm({ title: "", slug: "", description: "", order: "" });
            onClose();
            toast.success("لیست باموفقیت ویرایش شد");
        } catch (err: any) {
            toast.error(err)
        }
    };

    return (
        <div onClick={onClose} className='fixed bg-overview z-20 top-0 right-0 left-0 bottom-0'>
            <div onClick={(e) => e.stopPropagation()} className="w-[60%] p-4 bg-gray-50 dark:bg-dark mx-auto my-0 right-0 left-0 absolute top-[10%] flex flex-col">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <span className='block w-1 h-5 absolute right-0 bg-blueMenu'></span>
                        <span className='text-[14px]'>ویرایش لیست</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className='cursor-pointer'>
                        <svg width="16" height="16" className='fill-gray-300' viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                    </button>
                </div>
                <span className='w-full h-px block bg-gray-200 mt-4 mb-4'></span>
                <form onSubmit={submitFormHandle} className='flex justify-between flex-wrap gap-y-4'>
                    <div className="w-[48%] flex flex-col">
                        <label className='text-[14px] mb-4'>نام لیست</label>
                        <input
                            type="text"
                            name='title'
                            value={form.title}
                            onChange={inputChangeHandel}
                            className='bg-white pr-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm dark:bg-dark2 dark:border-gray-400 dark:text-white'
                            placeholder='نام لیست' />
                        {error && <small className='mt-2 mr-1 text-red-400'>{error.title}</small>}
                    </div>
                    <div className="w-[48%] flex flex-col">
                        <label className='text-[14px] mb-4'>مسیر لیست</label>
                        <input
                            type="text"
                            name='slug'
                            value={form.slug}
                            onChange={inputChangeHandel}
                            dir='ltr'
                            className='bg-white pl-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm dark:bg-dark2 dark:border-gray-400 dark:text-white'
                            placeholder='slug/url' />
                        {error && <small className='mt-2 mr-1 text-red-400'>{error.slug}</small>}
                    </div>
                    <div className="w-[48%] flex flex-col">
                        <label className='text-[14px] mb-4'>ردیف لیست</label>
                        <input
                            type="number"
                            name='order'
                            value={form.order}
                            onChange={inputChangeHandel}
                            className='bg-white pr-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm dark:bg-dark2 dark:border-gray-400 dark:text-white'
                            placeholder='ردیف لیست' />
                        {error && <small className='mt-2 mr-1 text-red-400'>{error.order}</small>}
                    </div>
                    <div className="w-full flex flex-col">
                        <label className='text-[14px] mb-4'>توضیحات (اختیاری)</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={inputChangeHandel}
                            placeholder='توضیحات'
                            className='bg-white dark:bg-dark2 dark:text-white dark:border-gray-400 pr-4 pt-2 h-50 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm'></textarea>
                    </div>
                    <div className="w-[48%] flex flex-col"></div>
                    <div className="flex justify-end w-full">
                        <button
                            type="submit"
                            disabled={isUpdating}
                            className='w-35 h-10 cursor-pointer rounded-sm text-white text-[14px] mt-10 bg-blueMenu flex items-center justify-center disabled:opacity-50 disabled:cursor-no-drop'>
                            {isUpdating ? <div className='dots'></div> : "ویرایش"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditShowcase;
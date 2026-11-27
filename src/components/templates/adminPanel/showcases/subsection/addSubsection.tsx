"use client";
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import { addSubsection, fetchShowcase, fetchShowcases, } from "@/features/showcases/showcases";
import React, { FormEvent, useState } from "react";
import toast from "react-hot-toast";

type Mode = "manual" | "auto";
type SortBy = "newest" | "oldest" | "views" | "likes" | "comments";

type AddSubsectionProps = {
  showcaseId: string;
  onClose: () => void;
  onSuccess?: () => void;
};

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: "newest", label: "جدیدترین‌ها" },
  { value: "oldest", label: "قدیمی‌ترین‌ها" },
  { value: "views", label: "پربازدید" },
  { value: "likes", label: "محبوب‌ترین‌ها" },
  { value: "comments", label: "پر بحث‌ترین‌ها" },
];

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const AddSubsection = ({
  showcaseId,
  onClose,
  onSuccess,
}: AddSubsectionProps) => {
  const dispatch = useAppDispatch();
  const { isUpdating } = useAppSelector((state) => state.showcases);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    order: "",
    limit: "8",
    mode: "manual" as Mode,
    sortBy: "newest" as SortBy,
    isActive: true,
  });

  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState({
    title: "",
    slug: "",
    sortBy: "",
  });

  const inputChangeHandel = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    if (name === "title") {
      setForm((prev) => ({
        ...prev,
        title: value,
        slug: slugTouched ? prev.slug : slugify(value),
      }));
      setError((prev) => ({ ...prev, title: "" }));
      return;
    };

    if (name === "slug") {
      setSlugTouched(true);
      setForm((prev) => ({ ...prev, slug: slugify(value) }));
      setError((prev) => ({ ...prev, slug: "" }));
      return;
    }

    if (name === "isActive") {
      setForm((prev) => ({ ...prev, isActive: !!checked }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "sortBy") {
      setError((prev) => ({ ...prev, sortBy: "" }));
    }
  };

  const submitFormHandel = async (e: FormEvent) => {
    e.preventDefault();

    const errorMessage = {
      title: form.title.trim() ? "" : "عنوان الزامی می‌باشد",
      slug: form.slug.trim() ? "" : "مسیر الزامی می‌باشد",
      sortBy:
        form.mode === "auto" && !form.sortBy
          ? "برای حالت خودکار، نوع مرتب‌سازی الزامی است"
          : "",
    };

    setError(errorMessage);
    if (Object.values(errorMessage).some(Boolean)) {
      toast.error("فیلدها را کامل کنید");
      return;
    };

    try {
      await dispatch(
        addSubsection({
          showcaseId,
          data: {
            title: form.title.trim(),
            slug: form.slug.trim().toLowerCase(),
            mode: form.mode,
            sortBy: form.mode === "auto" ? form.sortBy : null,
            limit: form.limit ? Number(form.limit) : 8,
            order: form.order ? Number(form.order) : 0,
            isActive: form.isActive,
          },
        })
      ).unwrap();

      await dispatch(fetchShowcase({ param: showcaseId }));
      await dispatch(fetchShowcases({}));
      toast.success("زیربخش با موفقیت ایجاد شد");
      onSuccess?.();
      onClose();
    } catch (err: any) {
      toast.error(err || "خطا در ایجاد زیربخش");
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed bg-overview z-20 top-0 right-0 left-0 bottom-0"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[60%] p-4 bg-gray-50 mx-auto my-0 right-0 left-0 absolute top-[10%] flex flex-col"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="block w-1 h-5 absolute right-0 bg-blueMenu"></span>
            <span className="text-[14px]">ایجاد زیربخش</span>
          </div>
          <button type="button" onClick={onClose} className="cursor-pointer">
            <svg
              width="16"
              height="16"
              className="fill-gray-300"
              viewBox="0 0 256 256"
            >
              <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path>
            </svg>
          </button>
        </div>
        <span className="w-full h-px block bg-gray-200 mt-4 mb-4"></span>
        <form
          onSubmit={submitFormHandel}
          className="flex justify-between flex-wrap gap-y-4"
        >
          <div className="w-[48%] flex flex-col">
            <label className="text-[14px] mb-4">عنوان زیربخش</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={inputChangeHandel}
              className="bg-white pr-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm"
              placeholder="مثلاً محبوب‌ترین‌ها"
            />
            {error.title && (
              <small className="mt-2 mr-1 text-red-400">{error.title}</small>
            )}
          </div>
          <div className="w-[48%] flex flex-col">
            <label className="text-[14px] mb-4">مسیر (slug)</label>
            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={inputChangeHandel}
              dir="ltr"
              className="bg-white pl-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm"
              placeholder="most-popular"
            />
            {error.slug && (
              <small className="mt-2 mr-1 text-red-400">{error.slug}</small>
            )}
          </div>
          <div className="w-[48%] flex flex-col">
            <label className="text-[14px] mb-4">حالت</label>
            <select
              name="mode"
              value={form.mode}
              onChange={inputChangeHandel}
              className="bg-white pr-4 h-10 border border-gray-200 text-[13px] text-gray-icon rounded-sm"
            >
              <option value="manual">دستی (انتخاب مقالات توسط مدیر)</option>
              <option value="auto">خودکار (بر اساس مرتب‌سازی)</option>
            </select>
          </div>
          {form.mode === "auto" && (
            <div className="w-[48%] flex flex-col">
              <label className="text-[14px] mb-4">مرتب‌سازی</label>
              <select
                name="sortBy"
                value={form.sortBy}
                onChange={inputChangeHandel}
                className="bg-white pr-4 h-10 border border-gray-200 text-[13px] text-gray-icon rounded-sm"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {error.sortBy && (
                <small className="mt-2 mr-1 text-red-400">{error.sortBy}</small>
              )}
            </div>
          )}
          <div className="w-[48%] flex flex-col">
            <label className="text-[14px] mb-4">ترتیب نمایش</label>
            <input
              type="number"
              name="order"
              min={0}
              value={form.order}
              onChange={inputChangeHandel}
              className="bg-white pr-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm"
              placeholder="0"
            />
          </div>
          <div className="w-[48%] flex flex-col">
            <label className="text-[14px] mb-4">حداکثر تعداد مقاله</label>
            <input
              type="number"
              name="limit"
              min={1}
              max={50}
              value={form.limit}
              onChange={inputChangeHandel}
              className="bg-white pr-4 h-10 border border-gray-200 text-[14px] placeholder:text-[13px] text-gray-icon rounded-sm"
              placeholder="8"
            />
          </div>
          <div className="w-full flex items-center gap-x-2 mt-2">
            <input
              id="isActive"
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={inputChangeHandel}
              className="w-4 h-4 accent-green-1 cursor-pointer"
            />
            <label htmlFor="isActive" className="text-[13px] cursor-pointer">
              فعال باشد
            </label>
          </div>
          <div className="flex justify-end w-full">
            <button
              type="submit"
              disabled={isUpdating}
              className="w-35 h-10 cursor-pointer rounded-sm text-white text-[14px] mt-6 bg-blueMenu flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUpdating ? <div className="dots"></div> : "ذخیره"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSubsection;
"use client";
import { fetchArticles } from "@/features/articles/articles";
import { useAppDispatch, useAppSelector } from "@/features/hooks";
import {
  addArticleToShowcase,
  fetchShowcase,
  fetchShowcases,
} from "@/features/showcases/showcases";
import React, {
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import toast from "react-hot-toast";

type AddArticleSubsectionProps = {
  showcaseId: string;
  subsectionId: string;
  onClose: () => void;
  onSuccess?: () => void;
};

const getArticleId = (item: any): string | null => {
  if (!item) return null;
  if (typeof item.article === "string") return item.article;
  if (item.article?._id) return item.article._id;
  return null;
};

const AddArticleSubsection = ({
  showcaseId,
  subsectionId,
  onClose,
  onSuccess,
}: AddArticleSubsectionProps) => {
  const dispatch = useAppDispatch();
  const { articles, isLoading: articlesLoading } = useAppSelector(
    (s) => s.articles
  );
  const { showcases, selectedShowcase, isUpdating } = useAppSelector(
    (s) => s.showcases
  );

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch(fetchArticles({ limit: 50 }));
  }, [dispatch]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const showcase = useMemo(() => {
    if (selectedShowcase?._id === showcaseId) return selectedShowcase;
    return showcases.find((s) => s._id === showcaseId) || null;
  }, [selectedShowcase, showcases, showcaseId]);

  const subsection = useMemo(() => {
    return (
      showcase?.subsections?.find((sub: any) => sub._id === subsectionId) ||
      null
    );
  }, [showcase, subsectionId]);

  const alreadyInListIds = useMemo(() => {
    const ids = (subsection?.articles || [])
      .map(getArticleId)
      .filter(Boolean) as string[];
    return new Set(ids);
  }, [subsection]);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((article) => {
      const title = (article.title || "").toLowerCase();
      const slug = (article.slug || "").toLowerCase();
      return title.includes(q) || slug.includes(q);
    });
  }, [articles, search]);

  const toggleSelect = (articleId: string) => {
    if (alreadyInListIds.has(articleId)) return;
    setSelectedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const submitFormHandel = async (e: FormEvent) => {
    e.preventDefault();

    if (selectedIds.length === 0) {
      toast.error("حداقل یک مقاله انتخاب کنید");
      return;
    };

    let ok = 0;
    let failed = 0;

    for (const articleId of selectedIds) {
      try {
        await dispatch(
          addArticleToShowcase({
            showcaseId,
            articleId,
            subsectionId,
          })
        ).unwrap();
        ok++;
      } catch {
        failed++;
      }
    }

    if (ok > 0) {
      toast.success(`${ok} مقاله به زیربخش اضافه شد`);
      await dispatch(fetchShowcase({ param: showcaseId }));
      await dispatch(fetchShowcases({}));
      setSelectedIds([]);
      setSearch("");
      onSuccess?.();
      onClose();
    }

    if (failed > 0) {
      toast.error(`${failed} مورد اضافه نشد`);
    }
  };

  const selectedLabel =
    selectedIds.length === 0
      ? "مقاله را انتخاب کنید"
      : `${selectedIds.length} مقاله انتخاب شده`;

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
            <span className="text-[14px]">
              افزودن مقاله به زیربخش
              {subsection?.title ? ` «${subsection.title}»` : ""}
            </span>
          </div>
          <button type="button" onClick={onClose} className="cursor-pointer">
            ✕
          </button>
        </div>
        <span className="w-full h-px block bg-gray-200 mt-4 mb-4"></span>

        <form onSubmit={submitFormHandel} className="flex flex-col gap-y-4">
          <div className="w-full flex flex-col relative" ref={dropdownRef}>
            <button
              type="button"
              className="bg-white rounded-sm px-4 border h-12 border-gray-200 cursor-pointer relative text-start"
              onClick={() => setIsOpen((p) => !p)}
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] truncate">{selectedLabel}</span>
                <span>▾</span>
              </div>
            </button>
            {isOpen && (
              <div
                className="bg-white border z-20 border-gray-200 rounded-sm p-2 absolute right-0 left-0 top-[calc(100%+4px)] shadow-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-10 w-full px-3 bg-gray-100 rounded-sm text-[14px] outline-none mb-2"
                  placeholder="جست‌وجوی مقاله"
                />
                <div className="max-h-48 overflow-y-auto">
                  {articlesLoading ? (
                    <p className="text-center text-[13px] text-gray-400 py-4">
                      در حال بارگذاری...
                    </p>
                  ) : filteredArticles.length ? (
                    filteredArticles.map((article) => {
                      const alreadyInList = alreadyInListIds.has(article._id!);
                      const isSelected = selectedIds.includes(article._id!);

                      return (
                        <div
                          key={article._id}
                          onClick={() => toggleSelect(article._id!)}
                          className={`mt-2 border p-2 flex items-center justify-between rounded-sm text-[13px]
                            ${
                              alreadyInList
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed opacity-70"
                                : isSelected
                                  ? "bg-green-50 border-green-400 cursor-pointer"
                                  : "border-gray-200 hover:bg-gray-50 cursor-pointer"
                            }`}
                        >
                          <div className="flex items-center gap-x-2">
                            <input
                              type="checkbox"
                              checked={isSelected || alreadyInList}
                              disabled={alreadyInList}
                              onChange={() => {}}
                              className="accent-green-600 pointer-events-none"
                            />
                            <span>
                              {article.title}
                              {alreadyInList ? " (قبلاً اضافه شده)" : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-center text-[13px] text-gray-400 py-4">
                      مقاله‌ای یافت نشد
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
          {selectedIds.length > 0 && (
            <p className="text-[12px] text-gray-500">
              {selectedIds.length} مقاله انتخاب شده است
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isUpdating || selectedIds.length === 0}
              className="w-35 h-10 bg-blueMenu text-white text-[14px] rounded-sm disabled:opacity-50"
            >
              {isUpdating ? "در حال ذخیره..." : "ذخیره"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddArticleSubsection;
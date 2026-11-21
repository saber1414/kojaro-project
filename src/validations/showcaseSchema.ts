import * as yup from "yup";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const showcaseArticleSchema = yup.object({
  article: yup.string().required("شناسه مقاله الزامی است"),
  order: yup.number().integer().min(0).optional(),
});

const subsectionSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(2, "عنوان زیربخش حداقل ۲ کاراکتر")
    .max(100)
    .required("عنوان زیربخش الزامی است"),
  slug: yup
    .string()
    .trim()
    .lowercase()
    .matches(slugRegex, "slug زیربخش نامعتبر است")
    .max(100)
    .required("slug زیربخش الزامی است"),
  mode: yup
    .string()
    .oneOf(["manual", "auto"], "mode باید manual یا auto باشد")
    .default("manual"),
  sortBy: yup
    .string()
    .oneOf(
      ["newest", "oldest", "views", "likes", "comments"],
      "sortBy نامعتبر است"
    )
    .nullable()
    .optional()
    .when("mode", {
      is: "auto",
      then: (schema) =>
        schema.required("برای mode=auto مقدار sortBy الزامی است"),
      otherwise: (schema) => schema.nullable().optional(),
    }),
  articles: yup
    .array()
    .of(showcaseArticleSchema)
    .optional()
    .default([]),
  limit: yup.number().integer().min(1).max(50).optional().default(8),
  order: yup.number().integer().min(0).optional().default(0),
  isActive: yup.boolean().optional().default(true),
});

export const createShowcaseSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(2, "عنوان حداقل ۲ کاراکتر")
    .max(120)
    .required("عنوان الزامی است"),
  slug: yup
    .string()
    .trim()
    .lowercase()
    .matches(slugRegex, "فقط حروف کوچک انگلیسی، عدد و خط تیره")
    .max(120)
    .required("slug الزامی است"),
  description: yup.string().trim().max(500).nullable().optional(),
  isActive: yup.boolean().optional().default(true),
  isFeatured: yup.boolean().optional().default(false),
  order: yup.number().integer().min(0).optional().default(0),
  coverImage: yup.string().nullable().optional(),
  articles: yup.array().of(showcaseArticleSchema).optional().default([]),
  subsections: yup.array().of(subsectionSchema).optional().default([]),
});

export const updateShowcaseSchema = createShowcaseSchema.partial();

export const createSubsectionSchema = subsectionSchema;

export const updateSubsectionSchema = subsectionSchema.partial().shape({
  title: yup.string().trim().min(2).max(100).optional(),
  slug: yup
    .string()
    .trim()
    .lowercase()
    .matches(slugRegex, "slug زیربخش نامعتبر است")
    .max(100)
    .optional(),
});

export const addArticleToShowcaseSchema = yup.object({
  articleId: yup.string().required("شناسه مقاله الزامی است"),
  order: yup.number().integer().min(0).optional(),
  subsectionId: yup.string().nullable().optional(),
});

export const removeArticleFromShowcaseSchema = yup.object({
  articleId: yup.string().required("شناسه مقاله الزامی است"),
  subsectionId: yup.string().nullable().optional(),
});

export const reorderShowcaseArticlesSchema = yup.object({
  orderedIds: yup
    .array()
    .of(yup.string().required())
    .min(1, "حداقل یک شناسه لازم است")
    .required("آرایه شناسه‌ها الزامی است"),
  subsectionId: yup.string().nullable().optional(),
});

export const reorderSubsectionsSchema = yup.object({
  orderedIds: yup
    .array()
    .of(yup.string().required())
    .min(1)
    .required("آرایه شناسه زیربخش‌ها الزامی است"),
});
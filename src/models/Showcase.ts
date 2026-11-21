import { Schema, Document, model, models, Types } from "mongoose";

export type SubsectionMode = "manual" | "auto";

export type SubsectionSortBy =
  | "newest"
  | "oldest"
  | "views"
  | "likes"
  | "comments";

export interface IShowcaseArticle {
  article: Types.ObjectId;
  order: number;
}

export interface ISubsection {
  title: string;
  slug: string;
  mode: SubsectionMode;
  sortBy?: SubsectionSortBy | null;
  articles: IShowcaseArticle[];
  limit: number;
  order: number;
  isActive: boolean;
}

export interface IShowcase extends Document {
  title: string;
  slug: string;
  description?: string | null;
  coverImage?: string | null;
  isActive: boolean;
  isFeatured: boolean;
  order: number;
  articles: IShowcaseArticle[];
  subsections: ISubsection[];
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const showcaseArticleSchema = new Schema<IShowcaseArticle>(
  {
    article: {
      type: Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const subsectionSchema = new Schema<ISubsection>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    mode: {
      type: String,
      enum: ["manual", "auto"],
      default: "manual",
    },
    sortBy: {
      type: String,
      enum: ["newest", "oldest", "views", "likes", "comments"],
      default: null,
    },
    articles: {
      type: [showcaseArticleSchema],
      default: [],
    },
    limit: {
      type: Number,
      default: 8,
      min: 1,
      max: 50,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: true }
);

const schema = new Schema<IShowcase>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },
    coverImage: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    articles: {
      type: [showcaseArticleSchema],
      default: [],
    },
    subsections: {
      type: [subsectionSchema],
      default: [],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

schema.index({ isActive: 1, order: 1 });
schema.index({ slug: 1 });

const ShowcaseModel =
  models.Showcase || model<IShowcase>("Showcase", schema);

export default ShowcaseModel;
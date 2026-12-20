import { Schema, Document, Types, model, models } from "mongoose";

export type FollowTargetType = "User" | "Category";
export interface IFollow extends Document {
  targetId: Types.ObjectId;
  targetType: FollowTargetType;
  user: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const schema: Schema<IFollow> = new Schema(
  {
    targetId: {
      type: Schema.Types.ObjectId,
      required: true,
      refPath: "targetType",
    },
    targetType: {
      type: String,
      required: true,
      enum: ["User", "Category"],
      default: "Category",
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

schema.index({ user: 1, targetType: 1, targetId: 1 }, { unique: true });

const FollowModel = models.Follow || model<IFollow>("Follow", schema);
export default FollowModel;
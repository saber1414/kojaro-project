import { Schema, model, models, InferSchemaType } from "mongoose";
import { FOLLOW_TARGET_TYPES } from "@/utils/follow";

const schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    targetType: {
      type: String,
      enum: FOLLOW_TARGET_TYPES,
      required: true,
    },
    targetId: {
      type: Schema.Types.ObjectId,
      required: true,
      refPath: "targetType",
    },
  },
  { timestamps: true }
);

schema.index({ user: 1, targetType: 1, targetId: 1 }, { unique: true });

schema.index({ targetType: 1, targetId: 1 });

export type IFollow = InferSchemaType<typeof schema> & { _id: Schema.Types.ObjectId };

const FollowModel = models.Follow || model("Follow", schema);
export default FollowModel;
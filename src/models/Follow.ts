import { Schema, model, models, InferSchemaType } from "mongoose";

export type FollowTargetType = "User" | "ArticleCategory";

const schema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        targetType: {
            type: String,
            enum: ["User", "ArticleCategory"] as const,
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

export type IFollow = InferSchemaType<typeof schema>;

const FollowModel = models.Follow || model("Follow", schema);
export default FollowModel;
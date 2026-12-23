import { Schema, Document, Types, model, models } from "mongoose";

export interface IReels extends Document {
    title: string;
    reels: string;
    poster: string;
    user: Types.ObjectId
};

const schema: Schema<IReels> = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 200,
    },
    reels: {
        type: String,
        required: true
    },
    poster: {
        type: String,
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

schema.index({ reels: 1, user: 1 });

const ReelsModels = models.Reels || model<IReels>("Reels", schema);
export default ReelsModels;
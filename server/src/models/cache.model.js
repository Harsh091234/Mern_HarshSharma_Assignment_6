import mongoose from "mongoose";

const cacheSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
        },
        data: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },
    },
    { timestamps: true }
);

export const Cache = mongoose.model("Cache", cacheSchema);

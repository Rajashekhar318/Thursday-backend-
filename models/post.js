import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    des: { type: String, required: true, trim: true, maxLength: 500 },
    image: { type: String, default: "" },
    imageData: { type: Buffer, select: false },
    imageType: { type: String, select: false },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
    },
    // likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "users" }],
});

export const postModel = mongoose.model("posts", postSchema);

import mongoose from "mongoose";
import { required } from "zod/mini";

export const contentTypes = ['image', 'pdf', 'link', 'audio', 'text', 'video'];

const contentSchema = new mongoose.Schema(
    {
        link: {
            type: String,
            required: false,
        },
        type: {
            type: String,
            enum: contentTypes,
            required: true,
        },
        title: {
            type: String,
            required: true,
            index: true,
        },
        filePath: {
            type: String,
            required: false,
        },
        tags: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tag",
        }],
        preview: {
            type: Object,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Content = mongoose.model('Content', contentSchema);
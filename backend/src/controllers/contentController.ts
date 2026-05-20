import express from 'express';
import mongoose from 'mongoose';
import type { Request, Response } from 'express';
import { Content, contentTypes } from '../models/contentModel.js';
import Tag from '../models/tagsModel.js';
import fs from 'fs';
import type { AuthRequest } from '../middleware/authMiddleware.js';
import { generatePreview } from '../utils/generatePreview.js';

export interface UploadRequest extends AuthRequest {
    file?: Express.Multer.File | undefined;
};

export const getContent = async (req: UploadRequest, res: Response) => {
    try {
        const content = await Content.find({
            userId: req.user._id,
        })
            .populate('tags')
            .sort({
                createdAt: -1
            });
        res.status(200).json(content);

    } catch (error: any) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const uploadContent = async (req: UploadRequest, res: Response) => {
    try {
        const { link, type, title, tags } = req.body;
        const filePath = req.file ? req.file.path : null;
        const tagsArray = Array.isArray(tags) ? tags : (tags ? [tags] : []);
        const uniqueTags = [...new Set(tagsArray.map((t: string) => t.toLowerCase().trim()))];

        const existingTags = await Tag.find({
            title: { $in: uniqueTags }
        });
        const existingTagNames = existingTags.map(t => t.title);

        const missingTagNames = uniqueTags.filter(
            name => !existingTagNames.includes(name)
        );

        const newTags = missingTagNames.length > 0
            ? await Tag.insertMany(missingTagNames.map(
                name => ({ title: name })
            ), { ordered: false })
            : [];

        const allTagIds = [...existingTags, ...newTags].map(t => t._id);
        let preview = null;

        if (type === "link" && link) {
            preview = await generatePreview(link);
        }

        const newContent = await Content.create({
            link,
            type,
            title,
            filePath,
            tags: allTagIds,
            preview,
            userId: req.user._id,
        });

        res.status(201).json(newContent);

    } catch (error: any) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getContentByType = async (req: UploadRequest, res: Response) => {
    try {
        const type = req.params.type as string;

        if (!contentTypes.includes(type)) {
            return res.status(400).json({
                message: "Invalid content type"
            });
        }

        const content = await Content.find({
            type: type,
            userId: req.user._id,
        })
            .populate('tags')
            .sort({
                createdAt: -1
            });
        res.status(200).json(content);

    } catch (error: any) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getContentById = async (req: UploadRequest, res: Response) => {
    try {
        const { id } = req.params;
        const content = await Content.findOne({
            _id: id,
            userId: req.user._id
        }).populate('tags');

        if (!content) {
            return res.status(404).json({
                message: 'Content not found'
            });
        }
        res.json(content);
    } catch (error: any) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                message: 'Invalid ID format'
            });
        }
        res.status(500).json({
            message: error.message
        });
    }
};

export const getContentByTag = async (req: AuthRequest, res: Response) => {
    try {
        const query = req.query.q as string;
        console.log(query);
        
        if (!query || typeof query !== 'string') {
            return res.status(400).json({ 
                message: "Search term is required" 
            });
        }

        const contents = await Content.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(req.user._id)
                }
            },
            {
                $lookup: {
                    from: "tags",
                    localField: "tags",
                    foreignField: "_id",
                    as: "tagDocs"
                }
            },
            {
                $match: {
                    "tagDocs.title": {
                        $regex: query,
                        $options: "i"
                    }
                }
            },
            {
                $addFields: {
                    tags: "$tagDocs"
                }
            },
            {
                $project: {
                    tagDocs: 0
                }
            }
        ]);

        return res.status(200).json(contents);

    } catch (error: any) {
        res.status(500).json({
            message: error.message
        });
    }
}

export const deleteContentById = async (req: UploadRequest, res: Response) => {
    try {
        const { id } = req.params;
        const deletedContent = await Content.findOneAndDelete({
            _id: id,
            userId: req.user._id
        });

        if (!deletedContent) {
            return res.status(404).json({
                message: 'Content not found'
            });
        }

        if (deletedContent.filePath) {
            fs.unlink(deletedContent.filePath, (err) => {
                if (err) console.error("Failed to delete file:", err);
            });
        }

        res.json({
            message: 'Content deleted successfully',
            deletedContent
        });

    } catch (error: any) {
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                message: 'Invalid ID format'
            });
        }
        res.status(500).json({
            message: error.message
        });
    }
};

export const searchContent = async (req: UploadRequest, res: Response) => {
    try {
        const query = req.query.q as string;
        if(!query) {
            return res.json([]);
        }
        const contents = await Content.find({
            userId: req.user._id,
            title: {
                $regex: query,
                $options: "i"
            }
        })
        .limit(5)
        .select("_id type title");
        res.json(contents);

    } catch (error) {
        res.status(500).json({
            message: "Search failed"
        });
    }
};

export const getPreview = async (req: UploadRequest, res: Response) => {
    try {
        const url = req.query.url as string;
        
        if (!url || !url.trim()) {
            return res.status(400).json({
                message: "URL parameter is required"
            });
        }

        // Basic URL validation
        try {
            new URL(url);
        } catch {
            return res.status(400).json({
                message: "Invalid URL format"
            });
        }

        const preview = await generatePreview(url);
        res.json(preview);

    } catch (err: any) {
        console.error("Preview generation error:", err);
        res.status(500).json({
            message: "Failed to generate preview",
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};
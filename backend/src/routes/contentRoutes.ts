import express from "express";
import { Router } from "express";
import multer, { type StorageEngine } from 'multer'
import path from 'path';
import { authMiddleware } from "../middleware/authMiddleware.js";
import { deleteContentById, getContent, getContentById, getContentByType, uploadContent, searchContent, getPreview, getContentByTag } from "../controllers/contentController.js";

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    },
});

const upload = multer({
    storage
})

const router = Router();

router.get("/search", authMiddleware, searchContent);
router.get('/tags', authMiddleware, getContentByTag);
router.get('/preview', getPreview);
router.get('/', authMiddleware, getContent);
router.get('/type/:type', authMiddleware, getContentByType);
router.get('/:id', authMiddleware, getContentById);
router.post('/upload', authMiddleware, upload.single('uploaded_file'), uploadContent);
router.delete('/:id', authMiddleware, deleteContentById);

export default router;
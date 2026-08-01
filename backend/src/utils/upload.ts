import multer from 'multer';
import cloudinary from '../config/cloudinary';
import streamifier from 'streamifier';
import { Request, Response, NextFunction } from 'express';
import { sendResponse } from './response';

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

export const uploadToCloudinary = (folder: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.file) return next();

    try {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file!.buffer).pipe(uploadStream);
      });

      req.body.receiptImage = (result as any).secure_url;
      next();
    } catch (error) {
      return sendResponse({ res, status: 500, success: false, message: 'Image upload failed', data: error });
    }
  };
};

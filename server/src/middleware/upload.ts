import multer from 'multer';
import { config } from '../config';

const storage = multer.memoryStorage();

const fileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (file.mimetype === 'text/plain' || file.originalname.endsWith('.txt')) {
    cb(null, true);
  } else {
    cb(new Error('Only .txt files are allowed'));
  }
};

export const uploadCV = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: config.maxFileSize // 1MB
  }
}).single('cv');

import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

interface FileLike {
  originalname: string;
  mimetype: string;
}

const storage = multer.diskStorage({
  destination: (
    _req: unknown,
    _file: FileLike,
    cb: (err: Error | null, dest: string) => void
  ) => cb(null, uploadsDir),
  filename: (
    _req: unknown,
    file: FileLike,
    cb: (err: Error | null, name: string) => void
  ) => {
    const ext = path.extname(file.originalname) || '.jpg';
    const safeExt = /^\.(jpe?g|png|gif|webp)$/i.test(ext) ? ext : '.jpg';
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${safeExt}`;
    cb(null, name);
  },
});

const fileFilter = (
  _req: unknown,
  file: FileLike,
  cb: (err: Error | null, accept: boolean) => void
) => {
  const allowed = /^image\/(jpe?g|png|gif|webp)$/i.test(file.mimetype);
  if (allowed) cb(null, true);
  else cb(new Error('Only image files (JPEG, PNG, GIF, WebP) are allowed'), false);
};

export const upload = multer({
  storage,
  fileFilter: fileFilter as multer.Options['fileFilter'],
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

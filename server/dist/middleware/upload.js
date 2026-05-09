import multer from 'multer';
import path from 'path';
import fs from 'fs';
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname) || '.jpg';
        const safeExt = /^\.(jpe?g|png|gif|webp)$/i.test(ext) ? ext : '.jpg';
        const name = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${safeExt}`;
        cb(null, name);
    },
});
const fileFilter = (_req, file, cb) => {
    const allowed = /^image\/(jpe?g|png|gif|webp)$/i.test(file.mimetype);
    if (allowed)
        cb(null, true);
    else
        cb(new Error('Only image files (JPEG, PNG, GIF, WebP) are allowed'), false);
};
export const upload = multer({
    storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});
//# sourceMappingURL=upload.js.map
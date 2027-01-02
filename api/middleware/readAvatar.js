import multer from 'multer';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/"))
});

export function readAvatar(req, res, next) {
    upload.single("avatar")(req, res, (err) => {
        if(err?.code === "LIMIT_FILE_SIZE"){
            return res.status(400).json({ message: "Pick an image under 2 MB." });
        }
        if(err){
            return res.status(400).json({ message: "Your photo couldn't be read. Try another one."})
        }
        next()
    });
}

// Course pictures uploaded by the admin are saved in LearnHub/uploads and served at /uploads/...
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const ExpressError = require("./ExpressError");

const UPLOAD_DIR = path.join(__dirname,"..","uploads");
fs.mkdirSync(UPLOAD_DIR,{recursive:true});

const TYPES = {"image/jpeg":".jpg","image/png":".png","image/webp":".webp","image/gif":".gif"};

const upload = multer({
    storage:multer.diskStorage({
        destination:UPLOAD_DIR,
        filename:(req,file,cb)=> cb(null,crypto.randomUUID() + TYPES[file.mimetype]),
    }),
    limits:{fileSize:5 * 1024 * 1024,files:1},
    fileFilter:(req,file,cb)=>
        TYPES[file.mimetype] ? cb(null,true) : cb(new ExpressError(400,"Only JPG, PNG, WEBP or GIF images are allowed")),
});

// removes a picture we uploaded earlier; other URLs are left alone
const removeUpload = (url) =>{
    if(typeof url === "string" && url.startsWith("/uploads/")){
        fs.unlink(path.join(UPLOAD_DIR,path.basename(url)),()=>{});
    }
};

module.exports = {upload,removeUpload,UPLOAD_DIR};

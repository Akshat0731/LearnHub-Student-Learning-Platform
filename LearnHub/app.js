require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const connectDB = require("./config/db.js");
const {MONGO_URI} = connectDB;
const {sanitizeInputs,checkSessionUser,notFound,errorHandler} = require("./middleware.js");
const {UPLOAD_DIR} = require("./utils/upload.js");
const wrapAsync = require("./utils/wrapAsync.js");

const isProduction = process.env.NODE_ENV === "production";
const port = process.env.PORT || 3000;
const CLIENT_DIR = path.join(__dirname,"client","dist");      // created by "npm run build"

if(!process.env.SESSION_SECRET){
    if(isProduction){
        throw new Error("SESSION_SECRET is not set. Add it to your environment variables.");
    }
    console.warn("SESSION_SECRET is not set, using an insecure development secret. Copy .env.example to .env.");
}

// behind a proxy (Render, Railway, Heroku...) the secure cookie only works if Express trusts it
if(isProduction){
    app.set("trust proxy",1);
}

// ---------- static files ----------
app.use("/uploads",express.static(UPLOAD_DIR,{setHeaders:(res)=>res.set("X-Content-Type-Options","nosniff")}));
app.use(express.static(path.join(__dirname,"public")));     // css and images
app.use(express.static(CLIENT_DIR));                        // the built React app
app.get("/favicon.ico",(req,res)=>res.status(204).end());

// ---------- REST API ----------
app.use("/api",
    express.json(),
    express.urlencoded({extended:true}),
    session({
        secret:process.env.SESSION_SECRET || "learnhub-dev-secret",
        resave:false,
        saveUninitialized:false,
        store:MongoStore.create({mongoUrl:MONGO_URI,touchAfter:24 * 3600}),      // sessions live in MongoDB
        cookie:{httpOnly:true,sameSite:"lax",secure:isProduction,maxAge:7 * 24 * 60 * 60 * 1000},
    }),
    sanitizeInputs,
    wrapAsync(checkSessionUser),
);
app.use("/api/auth",require("./routes/api/auth.js"));
app.use("/api/courses",require("./routes/api/course.js"));
app.use("/api/enrollments",require("./routes/api/enrollment.js"));
app.use("/api/feedback",require("./routes/api/feedback.js"));
app.use("/api/contact",require("./routes/api/contact.js"));
app.use("/api/admin",require("./routes/api/admin.js"));
app.use("/api",notFound);

// ---------- every other page is handled by React Router ----------
app.get("*",(req,res,next)=>{
    if(path.extname(req.path)) return next();               // a missing file is a real 404
    const index = path.join(CLIENT_DIR,"index.html");
    if(!fs.existsSync(index)){
        return res.status(503).send("The React app is not built yet. Run: npm run build");
    }
    res.sendFile(index);
});

app.use(notFound);
app.use(errorHandler);

connectDB()
.then(()=>{
    app.listen(port,()=>{
        console.log(`LearnHub running at http://localhost:${port}`);
    });
})
.catch((err)=>{
    console.log("Failed to connect to MongoDB at",MONGO_URI);
    console.log("ERROR:",err.message);
    console.log("Is MongoDB running? (or fix MONGO_URI in your .env)");
    process.exit(1);
});

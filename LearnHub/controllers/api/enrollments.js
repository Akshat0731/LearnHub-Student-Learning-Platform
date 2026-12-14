const Enrollment = require("../../models/enrollment.js");
const Course = require("../../models/course.js");
const ExpressError = require("../../utils/ExpressError");
const {calculateProgress} = require("../../utils/progress.js");

module.exports.create = async (req,res)=>{
    let {course_id} = req.body;
    if(!(await Course.exists({_id:course_id}))){
        throw new ExpressError(404,"Course not found");
    }
    // a second enrollment hits the unique {user, course} index -> 409 from the error handler
    await Enrollment.create({user:req.session.user.user_id,course:course_id});
    res.status(201).json({status:"success",message:"Course enrolled successfully"});
}

module.exports.mine = async (req,res)=>{
    let rows = await Enrollment.find({user:req.session.user.user_id})
        .sort({enroll_date:-1})
        .populate("course","title description");

    let courses = rows
        .filter((e)=> e.course)          // skip enrollments whose course no longer exists
        .map((e)=>({
            course_id:e.course._id.toString(),
            title:e.course.title,
            description:e.course.description,
            enroll_date:e.enroll_date,
            progress:e.progress,
        }));

    res.json({status:"success",courses});
}

// is the logged in user enrolled in this course, and how far are they?
module.exports.show = async (req,res)=>{
    const row = await Enrollment.findOne({user:req.session.user.user_id,course:req.params.id});
    res.json({
        status:"success",
        enrolled:!!row,
        progress:row?.progress || 0,
        completed_videos:row?.completed_videos || [],
    });
}

// called by the video player when a video has been watched
module.exports.progress = async (req,res)=>{
    const {video_id,total_videos} = req.body;
    const course = await Course.findById(req.params.id);
    if(!course){
        throw new ExpressError(404,"Course not found");
    }
    const isPlaylist = !!course.youtube_playlist_id;
    if(!isPlaylist && video_id !== course.youtube_video_id){
        throw new ExpressError(400,"This video is not part of the course");
    }

    // $addToSet: watching the same video twice counts once
    const row = await Enrollment.findOneAndUpdate(
        {user:req.session.user.user_id,course:course._id},
        {$addToSet:{completed_videos:video_id}},
        {new:true},
    );
    if(!row){
        throw new ExpressError(403,"Enroll in this course to track progress");
    }
    // the player knows the real length of a playlist, the typed video count is only a fallback
    const total = isPlaylist ? total_videos || course.video_count : 1;
    row.progress = calculateProgress(row.completed_videos.length,total,row.progress);
    await row.save();
    res.json({status:"success",progress:row.progress,completed_videos:row.completed_videos});
}

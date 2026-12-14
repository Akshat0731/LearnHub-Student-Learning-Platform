// Course progress = watched videos / total videos. It never goes backwards.
function calculateProgress(watchedCount,totalVideos,previous = 0){
    const total = Math.max(1,Math.floor(totalVideos) || 1);
    const percent = Math.round((Math.min(watchedCount,total) / total) * 100);
    return Math.min(100,Math.max(previous || 0,percent));
}

module.exports = {calculateProgress};

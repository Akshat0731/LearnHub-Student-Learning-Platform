// Turns whatever the admin pastes (links, paths) into values the site can actually use.
// No dependencies, so it is easy to test.

const YT_ID = /^[\w-]{6,64}$/;

const toUrl = (value) =>{
    try{
        return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    }catch{
        return null;
    }
};
const isYouTube = (url) => url && /(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be)$/i.test(url.hostname);

// "https://youtu.be/abc", "...watch?v=abc", "...embed/abc" or just "abc" -> "abc"
function videoId(value = ""){
    const text = value.trim();
    if(!text || YT_ID.test(text)) return text;
    const url = toUrl(text);
    if(!isYouTube(url)) return null;
    const id = url.hostname.endsWith("youtu.be")
        ? url.pathname.split("/")[1]
        : url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
    return id && id !== "videoseries" && YT_ID.test(id) ? id : null;
}

function playlistId(value = ""){
    const text = value.trim();
    if(!text || YT_ID.test(text)) return text;
    const url = toUrl(text);
    const id = isYouTube(url) ? url.searchParams.get("list") : null;
    return id && YT_ID.test(id) ? id : null;
}

// Returns a usable <img src>, "" for empty, or null when the value can never work in a browser.
function imageUrl(value = ""){
    let text = String(value).trim();
    if(!text) return "";
    if(/^[a-z]:[\\/]/i.test(text) || /^file:/i.test(text)) return null;       // a file on the admin's own computer

    if(/^https?:\/\//i.test(text)){
        // a Google Drive "share" link is a web page, not a picture
        const drive = text.match(/drive\.google\.com\/(?:file\/d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]+)/);
        return drive ? `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1000` : text;
    }
    if(/^data:image\//i.test(text) || text.startsWith("//")) return text;

    text = text.replace(/\\/g,"/").replace(/^(\.{0,2}\/)+/,"").replace(/^public\//,"");
    if(!text.includes("/")) text = `images/${text}`;
    return `/${text}`;
}

module.exports = {videoId,playlistId,imageUrl};

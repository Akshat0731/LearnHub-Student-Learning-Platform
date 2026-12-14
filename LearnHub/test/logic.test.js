const test = require("node:test");
const assert = require("node:assert");
const {videoId,playlistId,imageUrl} = require("../utils/media.js");
const {calculateProgress} = require("../utils/progress.js");

test("YouTube links become ids",()=>{
    for(const v of ["rfscVS0vtbw","https://youtu.be/rfscVS0vtbw?t=3","https://www.youtube.com/watch?v=rfscVS0vtbw&list=PLabcdefgh",
        "youtube.com/embed/rfscVS0vtbw","https://youtube.com/shorts/rfscVS0vtbw"]){
        assert.equal(videoId(v),"rfscVS0vtbw",v);
    }
    assert.equal(videoId("https://example.com/watch?v=rfscVS0vtbw"),null);
    assert.equal(playlistId("https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9"),"PL-osiE80TeTt2d9");
});

test("image paths are repaired",()=>{
    for(const v of ["a.jpg","images/a.jpg","public/images/a.jpg","./public/images/a.jpg","..\\public\\images\\a.jpg","/images/a.jpg"]){
        assert.equal(imageUrl(v),"/images/a.jpg",v);
    }
    assert.equal(imageUrl("/uploads/x.png"),"/uploads/x.png");
    assert.equal(imageUrl("https://drive.google.com/file/d/AB_c-1/view?usp=sharing"),"https://drive.google.com/thumbnail?id=AB_c-1&sz=w1000");
    assert.equal(imageUrl("C:\\Users\\me\\a.jpg"),null);
    assert.equal(imageUrl(""),"");
});

test("progress grows and never goes back",()=>{
    assert.equal(calculateProgress(1,1),100);
    assert.equal(calculateProgress(1,15),7);
    assert.equal(calculateProgress(20,15),100);
    assert.equal(calculateProgress(1,10,60),60);
});

import { useEffect, useRef } from "react";

const WATCHED_AT = 0.9; // a video counts as completed at 90%

let apiPromise;
function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });
  return apiPromise;
}

// onWatched(videoId, totalVideos) is called when a video has been watched.
// If it returns false (saving failed) it is tried again a little later.
export default function VideoPlayer({ videoId, playlistId, onWatched }) {
  const box = useRef(null);
  const callback = useRef(onWatched);
  callback.current = onWatched;

  useEffect(() => {
    let player, timer, cancelled = false;
    const sent = new Set();

    async function check() {
      if (!callback.current || !player?.getDuration) return;
      const duration = player.getDuration();
      const ended = player.getPlayerState() === 0;
      if (!duration || (!ended && player.getCurrentTime() / duration < WATCHED_AT)) return;

      const list = playlistId ? player.getPlaylist() : null;
      const id = list ? list[player.getPlaylistIndex()] : videoId;
      if (!id || sent.has(id)) return;
      sent.add(id);
      if ((await callback.current(id, list ? list.length : 1)) === false) {
        setTimeout(() => sent.delete(id), 10000);
      }
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      // YouTube replaces this element with its iframe, so React must not manage it
      const target = document.createElement("div");
      box.current.appendChild(target);
      player = new YT.Player(target, {
        width: "100%",
        height: "100%",
        ...(playlistId
          ? { playerVars: { listType: "playlist", list: playlistId } }
          : { videoId }),
        events: { onStateChange: check },
      });
      timer = setInterval(check, 1000);
    });

    return () => {
      cancelled = true;
      clearInterval(timer);
      player?.destroy?.();
      if (box.current) box.current.innerHTML = "";
    };
  }, [videoId, playlistId]);

  return <div className="video-box" ref={box} />;
}

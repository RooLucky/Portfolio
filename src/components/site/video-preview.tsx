"use client";

import { useEffect, useRef } from "react";
import { loadYouTubeApi, type YTPlayer } from "@/lib/youtube";

/**
 * A control-free YouTube player that is created as soon as the page
 * loads and pre-buffered (played for a moment, then paused at 0:00), so it
 * starts instantly when `active` turns true. When `active` turns false it
 * pauses, mutes and jumps back to 0:00. It plays with sound by default; if the
 * browser refuses (no click or tap on the page yet), it plays muted instead.
 * Captions are switched off.
 */
export function VideoPreview({
  videoId,
  active,
  sound = true,
}: {
  videoId: string;
  active: boolean;
  sound?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const activeRef = useRef(active);

  useEffect(() => {
    let cancelled = false;
    let warming = true;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !hostRef.current) return;
      const el = document.createElement("div");
      hostRef.current.append(el);
      playerRef.current = new YT.Player(el, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          mute: 1,
          cc_load_policy: 0,
          loop: 1,
          playlist: videoId,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.unloadModule?.("captions");
            // Warm-up: start playing so the opening seconds buffer.
            e.target.playVideo();
          },
          // Captions load as a module once playback starts; switch them off.
          onApiChange: (e) => e.target.unloadModule?.("captions"),
          // The browser refused to play with sound (visitor hasn't clicked the
          // page yet): fall back to playing muted.
          onAutoplayBlocked: (e) => {
            e.target.mute();
            if (activeRef.current) e.target.playVideo();
          },
          onStateChange: (e) => {
            if (warming && e.data === YT.PlayerState.PLAYING) {
              warming = false;
              readyRef.current = true;
              if (!activeRef.current) {
                e.target.pauseVideo();
                e.target.seekTo(0, true);
              }
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [videoId]);

  useEffect(() => {
    activeRef.current = active;
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    if (active) {
      player.seekTo(0, true);
      if (sound) {
        player.unMute();
        player.setVolume(60);
      } else {
        player.mute();
      }
      player.playVideo();
      // Safety net: if playing with sound was refused without an
      // onAutoplayBlocked event, retry muted.
      const retry = window.setTimeout(() => {
        if (activeRef.current && ![1, 3].includes(player.getPlayerState())) {
          player.mute();
          player.playVideo();
        }
      }, 700);
      return () => window.clearTimeout(retry);
    }
    player.pauseVideo();
    player.mute();
    player.seekTo(0, true);
  }, [active, sound]);

  return (
    <div className="pointer-events-none relative aspect-video w-full overflow-hidden rounded-lg bg-black">
      <div ref={hostRef} className="absolute inset-0 [&>iframe]:size-full" />
    </div>
  );
}

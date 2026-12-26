"use client";

export function ChapterButton({ at, title }: { at: string; title: string }) {
  function seek() {
    const video = document.getElementById("demo-video");
    if (!(video instanceof HTMLVideoElement)) return;

    const [minutes, seconds] = at.split(":").map(Number);
    video.currentTime = minutes * 60 + seconds;
  }

  return (
    <button type="button" onClick={seek} aria-label={`Seek to ${at}: ${title}`}>
      {at}
    </button>
  );
}

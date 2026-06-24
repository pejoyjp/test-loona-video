"use client";

import { useState } from "react";

const NAV_HEIGHT = 72;

const videos = [
  {
    label: "Scene 01",
    title: "Meet the Moment",
    eyebrow: "Immersive Product Story",
    description:
      "A cinematic 16:9 product sequence with the subject held on the right, leaving a clean editorial area for messaging and controls.",
    src: "https://cdn.shopify.com/videos/c/o/v/b4a5f3ca041548268874c9d6a3b3baed.mp4",
  },
  {
    label: "Scene 02",
    title: "Shift the Mood",
    eyebrow: "Adaptive Visual System",
    description:
      "Switch between full-screen video states while the left panel stays readable, balanced, and clear across desktop and mobile sizes.",
    src: "https://cdn.shopify.com/videos/c/o/v/97867cb922e1438383d640bcbcb5e6f8.mp4",
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(0);
  const video = videos[activeVideo];

  return (
    <main className="min-h-svh overflow-hidden text-black">
      <nav
        className="flex w-full items-center justify-between px-5 md:px-10"
        style={{ height: NAV_HEIGHT }}
      >
        <a className="text-base font-semibold tracking-[0.18em]" href="#">
          AURORA
        </a>
        <div className="hidden items-center gap-8 text-sm text-black/62 md:flex">
          <a className="transition hover:text-black" href="#">
            Collection
          </a>
          <a className="transition hover:text-black" href="#">
            Motion
          </a>
          <a className="transition hover:text-black" href="#">
            Contact
          </a>
        </div>
        <button className="h-10 px-4 text-sm font-medium text-black underline-offset-4 transition hover:underline">
          Preview
        </button>
      </nav>

      <section
        className="relative isolate grid overflow-hidden bg-[#EBEBEB] md:grid-cols-[minmax(360px,42vw)_1fr]"
        style={{ minHeight: `calc(100svh - ${NAV_HEIGHT}px)` }}
      >
        <video
          key={video.src}
          className="absolute bottom-0 right-0 z-0 h-auto w-4/5"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={video.src} type="video/mp4" />
        </video>

        <div className="relative z-10 flex min-h-[calc(100svh-72px)] items-center px-5 py-10 md:px-10 lg:px-16">
          <div className="w-full max-w-[520px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-black/58">
              {video.eyebrow}
            </p>
            <h1 className="text-[clamp(3rem,8vw,7.25rem)] font-semibold leading-[0.9]">
              {video.title}
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-black/68 md:text-lg md:leading-8">
              {video.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {videos.map((item, index) => (
                <button
                  key={item.src}
                  className={`h-12 px-0 text-sm transition ${
                    activeVideo === index
                      ? "font-bold text-black underline underline-offset-8"
                      : "font-semibold text-black/62 hover:text-black"
                  }`}
                  onClick={() => setActiveVideo(index)}
                  type="button"
                  aria-pressed={activeVideo === index}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pointer-events-none hidden md:block" aria-hidden="true" />
      </section>
    </main>
  );
}

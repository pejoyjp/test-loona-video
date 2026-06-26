"use client";

import { useState } from "react";

const NAV_HEIGHT = 72;

const videos = [
  {
    label: "手机吸附 APP弹窗 充电合总",
    title: "手机吸附 APP弹窗 充电合总",
    eyebrow: "MP4",
    description: "0:16",
    src: "https://cdn.shopify.com/videos/c/o/v/32608523d9c445da829ab1322922c0f0.mp4",
  },
  {
    label: "手机吸附",
    title: "手机吸附",
    eyebrow: "MP4",
    description: "0:13",
    src: "https://cdn.shopify.com/videos/c/o/v/563827d7dad245c8b61cfa9aaae844ea.mp4",
  },
  {
    label: "充电合总",
    title: "充电合总",
    eyebrow: "MP4",
    description: "0:15",
    src: "https://cdn.shopify.com/videos/c/o/v/cdb8f9a9e1f1431f8f60f7e22110733c.mp4",
  },
  {
    label: "苏醒",
    title: "苏醒",
    eyebrow: "MP4",
    description: "0:07",
    src: "https://cdn.shopify.com/videos/c/o/v/39b5422b686f45d7b6e26b0ed201fe4d.mp4",
  },
  {
    label: "APP弹窗",
    title: "APP弹窗",
    eyebrow: "MP4",
    description: "MP4",
    src: "https://cdn.shopify.com/videos/c/o/v/d648bdb4d3db456495119e3a2a2b93ce.mp4",
  },
];

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(0);
  const video = videos[activeVideo];

  return (
    <main className="min-h-svh overflow-hidden text-white">
      <nav
        className="flex w-full items-center justify-between px-5 md:px-10"
        style={{ height: NAV_HEIGHT }}
      >
        <a className="text-base font-semibold tracking-[0.18em]" href="#">
          AURORA
        </a>
        <div className="hidden items-center gap-8 text-sm 2 md:flex">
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
        <button className="h-10 px-4 text-sm font-medium  underline-offset-4 transition hover:underline">
          Preview
        </button>
      </nav>

      <section
        className="relative isolate grid overflow-hidden md:grid-cols-[minmax(360px,42vw)_1fr]"
        style={{ minHeight: `calc(100svh - ${NAV_HEIGHT}px)` }}
      >
        <video
          key={video.src}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%]"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={video.src} type="video/mp4" />
        </video>

        <div className="flex min-h-[calc(100svh-72px)] items-center px-5 py-10 md:px-10 lg:px-16">
          <div className="w-full max-w-[520px]">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-black/58">
              {video.eyebrow}
            </p>
            <h1 className="text-[clamp(3rem,8vw,7.25rem)] font-semibold leading-[0.9]">
              {video.title}
            </h1>
            <p className="mt-7 max-w-md text-base leading-7  md:text-lg md:leading-8">
              {video.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {videos.map((item, index) => (
                <button
                  key={item.src}
                  className={`h-12 px-0 text-sm transition ${
                    activeVideo === index
                      ? "font-bold underline underline-offset-8"
                      : "font-semibold  hover:text-black"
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

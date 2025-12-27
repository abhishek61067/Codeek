export type Video = {
  id: string;
  title: string;
  category:
    | "React"
    | "Web Development"
    | "Next.js"
    | "React Authentication & Authorization";
  youtubeId: string;
};

export const videos: Video[] = [
  {
    id: "1",
    title: "React Basics Tutorial",
    category: "React",
    youtubeId: "dGcsHMXbSOA",
  },
  {
    id: "2",
    title: "Next.js 14 App Router Deep Dive",
    category: "Next.js",
    youtubeId: "mTz0GXj8NN0",
  },
  {
    id: "3",
    title: "Modern Web Development Practices",
    category: "Web Development",
    youtubeId: "fZ2v6T4rPzY",
  },
  {
    id: "4",
    title: "React Authentication & Authorization",
    category: "React Authentication & Authorization",
    youtubeId: "gbjqaiwjTZ8",
  },
];

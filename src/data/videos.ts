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
    title: "React Basic to Advanced Tutorial",
    category: "React",
    youtubeId: "dGcsHMXbSOA",
  },
  {
    id: "2",
    title: "Next.js 14 New Features",
    category: "Next.js",
    youtubeId: "mTz0GXj8NN0",
  },
  {
    id: "3",
    title: "Modern Web Development Playlists",
    category: "Web Development",
    youtubeId: "fZ2v6T4rPzY",
  },
  {
    id: "4",
    title: "React Authentication & Authorization-Full Course",
    category: "React Authentication & Authorization",
    youtubeId: "gbjqaiwjTZ8",
  },
  {
    id: "4",
    title: "Ecommerce Website with React Authentication & Authorization",
    category: "React Authentication & Authorization",
    youtubeId: "gbjqaiwjTZ8",
  },
];

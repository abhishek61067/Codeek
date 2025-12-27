import VideoGrid from "@/components/video/VideoGrid";
import { videos } from "@/data/videos";

export default function VideosPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <VideoGrid videos={videos} category="React" />
      <VideoGrid videos={videos} category="Next.js" />
      <VideoGrid videos={videos} category="Web Development" />
    </div>
  );
}

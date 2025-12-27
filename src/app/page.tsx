import VideoGrid from "@/components/video/VideoGrid";
import { videos } from "@/data/videos";
import { Box } from "@chakra-ui/react";
import Image from "next/image";

export default function Home() {
  return (
    <Box>
      <VideoGrid videos={videos} category="React" />
      <VideoGrid videos={videos} category="Next.js" />
      <VideoGrid videos={videos} category="Web Development" />
      <VideoGrid
        videos={videos}
        category="React Authentication & Authorization"
      />
    </Box>
  );
}

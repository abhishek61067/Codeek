"use client";

import { Box, Heading } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import VideoCard from "./VideoCard";
import { Video } from "@/data/videos";

type Props = {
  videos: Video[];
  category: string;
};

export default function VideoGrid({ videos, category }: Props) {
  const filtered = videos.filter((v) => v.category === category);

  return (
    <Box mb={8}>
      <Heading size="lg" mb={4}>
        {category} Tutorials
      </Heading>

      <Swiper
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {filtered.map((video) => (
          <SwiperSlide key={video.id}>
            <VideoCard title={video.title} youtubeId={video.youtubeId} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}

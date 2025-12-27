"use client";

import { Box, Text } from "@chakra-ui/react";

type Props = {
  title: string;
  youtubeId: string;
};

export default function VideoCard({ title, youtubeId }: Props) {
  return (
    <Box w="300px" bg="gray.800" rounded="md" p={4}>
      <iframe
        width="100%"
        height="170"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <Text mt={2} fontWeight="600">
        {title}
      </Text>
    </Box>
  );
}

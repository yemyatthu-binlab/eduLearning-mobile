import { Card } from "@/components/ui/card";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Feather } from "@expo/vector-icons";
import React from "react";

const CourseInDrawerHeader = ({
  title,
  imageUrl,
}: {
  title: string;
  imageUrl: string;
}) => {
  return (
    <Card className="bg-primary-shade-1 rounded-2xl m-2 px-3 py-2">
      <HStack className="items-center">
        <Image
          source={
            typeof imageUrl === "string"
              ? { uri: imageUrl }
              : require("@/assets/images/courses/course-img.png")
          }
          className="w-16 h-16 rounded-lg"
          alt="courseImgOne"
        />
        <VStack className="ml-4 flex-1">
          <HStack className="items-center mb-1">
            <Feather name="bookmark" color="#FFFFFF" size={14} />
            <Text size="sm" className="text-white ml-1">
              Course Overview
            </Text>
          </HStack>
          <Text semibold className="text-white">
            {title}
          </Text>
        </VStack>
      </HStack>
    </Card>
  );
};

export default CourseInDrawerHeader;

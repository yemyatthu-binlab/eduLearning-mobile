import { ICourse } from "@/api/types/courses";
import { Card } from "@/components/ui/card";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import React, { memo } from "react";
import { Pressable } from "react-native";

const CourseCard = ({ id, title, imageUrl }: ICourse["course"]) => {
  const imageSourse =
    typeof imageUrl === "string"
      ? { uri: imageUrl }
      : require("@/assets/images/courses/course-img.png");
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/course/[courseId]",
          params: { courseId: id },
        })
      }
    >
      <Card
        size="lg"
        className="p-0 bg-slate-100 rounded-2xl my-5 overflow-hidden border border-slate-300"
      >
        <Image
          source={imageSourse}
          className="h-60 w-full"
          alt="courseImgOne"
        />
        <Text size="xl" bold center className="my-4 text-black">
          {title}
        </Text>
      </Card>
    </Pressable>
  );
};

export default memo(CourseCard);

import { Card } from "@/components/ui/card";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

interface CourseCardProps {
  id: string | number;
  title: string;
  image: string;
}
const CourseCard = ({ id, title, image }: CourseCardProps) => {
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
        <Image source={image} className="h-60 w-full" alt="courseImgOne" />
        <Text size="xl" bold center className="my-4 text-black">
          {title}
        </Text>
      </Card>
    </Pressable>
  );
};

export default CourseCard;

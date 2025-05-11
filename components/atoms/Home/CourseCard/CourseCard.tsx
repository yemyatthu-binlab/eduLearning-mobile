import { Card } from "@/components/ui/card";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import React from "react";

interface CourseCardProps {
  title: string;
  image: string;
}
const CourseCard = ({ title, image }: CourseCardProps) => {
  return (
    <Card
      size="lg"
      className="p-0  bg-slate-100 rounded-2xl my-5 overflow-hidden border border-slate-300"
    >
      <Image source={image} className="h-72 w-full" alt="courseImgOne" />
      <Text size="xl" bold center className="my-4 text-black">
        {title}
      </Text>
    </Card>
  );
};

export default CourseCard;

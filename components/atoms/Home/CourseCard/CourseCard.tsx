import { Button, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import React, { memo } from "react";
import { Pressable, View } from "react-native";

// Define the props for the component, including the new fields
interface CourseCardProps {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  progress: number;
}

const CourseCard = ({
  id,
  title,
  imageUrl,
  description,
  progress,
}: CourseCardProps) => {
  const isCompleted = progress === 100;
  const status = isCompleted ? "Completed" : "In progress";
  const buttonText = isCompleted ? "Review" : "Continue";

  // Handle both remote and local images
  const imageSourse =
    typeof imageUrl === "string"
      ? { uri: imageUrl }
      : require("@/assets/images/courses/course-img.png");

  // Navigate to the course details page
  const handlePress = () => {
    router.push({
      pathname: "/course/[courseId]",
      params: { courseId: id },
    });
  };

  return (
    <Pressable className="my-8 active:opacity-80" onPress={handlePress}>
      <View className="flex-row items-start">
        <View className="flex-1 pr-4">
          <Text className="text-xs text-gray-500 uppercase tracking-wide">
            {status}
          </Text>
          <Text size="lg" bold className="my-1.5 leading-6">
            {title}
          </Text>
          <Button
            size="sm"
            variant="outline"
            action="secondary"
            onPress={handlePress}
            className="mt-4 rounded-3xl w-28 h-9 bg-gray-200"
          >
            <ButtonText className="font-semibold text-black">
              {buttonText}
            </ButtonText>
          </Button>
        </View>

        {/* Right side: course image */}
        <Image
          source={imageSourse}
          alt={`${title} course image`}
          className="w-36 h-36 rounded-xl bg-gray-100"
        />
      </View>

      <View className="mt-0">
        <Text className="text-xs font-bold mb-1.5">{`${progress}% Complete`}</Text>
        <Progress
          value={progress == 0 ? 2 : progress}
          size="sm"
          className="bg-gray-200 rounded-md"
        >
          <ProgressFilledTrack className="bg-gray-500" />
        </Progress>
      </View>
    </Pressable>
  );
};

export default memo(CourseCard);

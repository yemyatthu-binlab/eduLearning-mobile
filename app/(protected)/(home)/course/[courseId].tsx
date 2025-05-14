import { DrawerMenu } from "@/components/template";
import { Card } from "@/components/ui/card";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView } from "react-native";

const CourseDetailOverview = () => {
  const { courseId } = useLocalSearchParams();

  return (
    <DrawerMenu>
      <ScrollView
        contentContainerClassName="flex-grow"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require("@/assets/images/courses/course-img.png")}
          className="h-72 w-full"
          alt="courseImgOne"
        />
        <Card
          size="lg"
          variant="filled"
          className="flex-1 rounded-t-3xl -mt-32"
        >
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
        </Card>
      </ScrollView>
    </DrawerMenu>
  );
};
export default CourseDetailOverview;

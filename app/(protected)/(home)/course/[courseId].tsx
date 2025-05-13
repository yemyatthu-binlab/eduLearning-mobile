import { CourseDrawer } from "@/components/organisms";
import { Card } from "@/components/ui/card";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";

const CourseDetailOverview = () => {
  const { courseId } = useLocalSearchParams();
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <VStack className="flex-1">
      <TouchableOpacity
        onPress={() => {
          setShowDrawer(true);
        }}
        className="absolute z-10 top-14 left-6 bg-white shadow-2xl p-2 rounded-lg"
      >
        <Icon as={MenuIcon} size="xl" />
      </TouchableOpacity>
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
      {showDrawer && (
        <CourseDrawer
          isOpen={showDrawer}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </VStack>
  );
};
export default CourseDetailOverview;

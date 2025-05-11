import { CustomHeader } from "@/components/organisms";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import { Text } from "@/components/ui/text";
import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView } from "react-native";

const CourseDetailOverview = () => {
  const { courseId } = useLocalSearchParams();

  return (
    <SafeScreen>
      <CustomHeader showBack title={`CourseID: ${courseId}`} />
      <ScrollView contentContainerClassName="p-4 mt-16">
        <Stack.Screen options={{ title: `${courseId}` }} />
        <Text size="lg" center bold>
          Course Detail OverView with CourseID: {courseId}
        </Text>
      </ScrollView>
    </SafeScreen>
  );
};
export default CourseDetailOverview;

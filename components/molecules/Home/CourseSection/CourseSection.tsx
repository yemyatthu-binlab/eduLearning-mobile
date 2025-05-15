import { CourseCard, CourseSearchBar } from "@/components/atoms";
import DateSelector from "@/components/atoms/Home/DateSelector/DateSelector";
import { Text } from "@/components/ui/text";
import { DashboardIcon, PresentationSortIcon } from "@/icon/Home/home.icon";
import React from "react";
import { Pressable, View } from "react-native";
import colors from "tailwindcss/colors";

const CourseSection = () => {
  return (
    <View className="mx-4">
      <View className="flex-row mt-4">
        <DashboardIcon fill={colors.gray[400]} width={25} height={25} />
        <Text bold size="xl" className="ml-2">
          Your courses
        </Text>
      </View>
      {/* <View className="flex-row gap-3 mt-2">
        <Pressable className="rounded-xl bg-white px-4 py-2 active:opacity-80">
          <Text style={{ fontWeight: "bold" }}>To do</Text>
        </Pressable>
        <Pressable className="rounded-xl bg-white px-4 py-2 active:opacity-80">
          <Text style={{ fontWeight: "bold" }}>In Progress</Text>
        </Pressable>
        <Pressable className="rounded-xl bg-white px-4 py-2 active:opacity-80">
          <Text style={{ fontWeight: "bold" }}>Complete</Text>
        </Pressable>
      </View> */}
      <View className="flex-row items-center justify-center">
        <CourseSearchBar />
        <Pressable className="items-center justify-center mt-3 ml-2 mr-1 active:opacity-80">
          <PresentationSortIcon width={25} height={25} />
        </Pressable>

        <DateSelector />
      </View>
      <CourseCard
        id={1}
        title="Learn with Us!"
        image={require("@/assets/images/courses/course-img.png")}
      />
      <CourseCard
        id={2}
        title="Explore variety of topics"
        image={require("@/assets/images/courses/course-img-2.png")}
      />
      {/* <View className="bg-white justify-center items-center mt-20">
        <Image
          source={require("@/assets/images/ghost_404.gif")}
          className="w-[150] h-[150] bg-white"
        />
        <ThemedText style={{ fontWeight: "bold" }} className="mt-2">
          Sorry, no courses found.
        </ThemedText>
      </View> */}
    </View>
  );
};

export default CourseSection;

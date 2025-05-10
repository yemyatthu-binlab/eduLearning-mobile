import CourseSearchBar from "@/components/atoms/Home/CourseSearchBar/CourseSearchBar";
import DateSelector from "@/components/atoms/Home/DateSelector/DateSelector";
import { ThemedText } from "@/components/ThemedText";
import { DashboardIcon, PresentationSortIcon } from "@/icon/Home/home.icon";

import React from "react";
import { Image, Pressable, View } from "react-native";
import colors from "tailwindcss/colors";

const CourseSection = () => {
  return (
    <View className="mx-4">
      <View className="flex-row my-4">
        <DashboardIcon fill={colors.gray[400]} width={25} height={25} />
        <ThemedText
          className="ml-2"
          style={{ fontSize: 18, fontWeight: "bold" }}
        >
          Your courses
        </ThemedText>
      </View>
      <View className="flex-row gap-3 mt-2">
        <Pressable className="rounded-xl bg-slate-100 px-4 py-2 active:opacity-80">
          <ThemedText style={{ fontWeight: "bold" }}>To do</ThemedText>
        </Pressable>
        <Pressable className="rounded-xl bg-slate-100 px-4 py-2 active:opacity-80">
          <ThemedText style={{ fontWeight: "bold" }}>In Progress</ThemedText>
        </Pressable>
        <Pressable className="rounded-xl bg-slate-100 px-4 py-2 active:opacity-80">
          <ThemedText style={{ fontWeight: "bold" }}>Complete</ThemedText>
        </Pressable>
      </View>
      <View className="flex-row items-center justify-center">
        <CourseSearchBar />
        <Pressable className="items-center justify-center mt-3 ml-2 mr-1 active:opacity-80">
          <PresentationSortIcon width={25} height={25} />
        </Pressable>

        <DateSelector />
      </View>
      <View className="bg-white justify-center items-center mt-20">
        <Image
          source={require("@/assets/images/ghost_404.gif")}
          className="w-[150] h-[150] bg-white"
        />
        <ThemedText style={{ fontWeight: "bold" }} className="mt-2">
          Sorry, no courses found.
        </ThemedText>
      </View>
    </View>
  );
};

export default CourseSection;

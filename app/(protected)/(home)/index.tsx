import CourseSection from "@/components/molecules/Home/CourseSection/CourseSection";
import HeaderBar from "@/components/molecules/Home/HeaderBar/HeaderBar";
import HeaderTitle from "@/components/molecules/Home/HeaderTitle/HeaderTitle";
import { SafeScreen } from "@/components/template";
import React from "react";
import { ScrollView } from "react-native";

const HomeScreen = () => {
  return (
    <SafeScreen>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <HeaderBar padding="py-4 px-4" isFromHomeScreen />
        <HeaderTitle />
        <CourseSection />
      </ScrollView>
    </SafeScreen>
  );
};

export default HomeScreen;

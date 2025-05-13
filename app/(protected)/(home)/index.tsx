import CourseSection from "@/components/molecules/Home/CourseSection/CourseSection";
import HeaderBar from "@/components/molecules/Home/HeaderBar/HeaderBar";
import HeaderTitle from "@/components/molecules/Home/HeaderTitle/HeaderTitle";
import React from "react";
import { ScrollView } from "react-native";

const HomeScreen = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
      <HeaderBar padding="pt-16 pb-4 px-4" />
      <HeaderTitle />
      <CourseSection />
    </ScrollView>
  );
};

export default HomeScreen;

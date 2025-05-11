import CourseSection from "@/components/molecules/Home/CourseSection/CourseSection";
import HeaderBar from "@/components/molecules/Home/HeaderBar/HeaderBar";
import HeaderTitle from "@/components/molecules/Home/HeaderTitle/HeaderTitle";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import React from "react";
import { ScrollView } from "react-native";

const HomeScreen = () => {
  return (
    <SafeScreen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <HeaderBar />
        <HeaderTitle />
        <CourseSection />
      </ScrollView>
    </SafeScreen>
  );
};

export default HomeScreen;

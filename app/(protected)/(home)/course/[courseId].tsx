import UnitCard from "@/components/atoms/Courses/UnitCard/UnitCard";
import { courseModuleData } from "@/components/dummy";
import { CourseDrawer } from "@/components/organisms";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { VStack } from "@/components/ui/vstack";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Image, TouchableOpacity } from "react-native";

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
      <FlashList
        data={courseModuleData}
        extraData={[]}
        ListHeaderComponent={() => {
          return (
            <Image
              source={require("@/assets/images/courses/course-img.png")}
              className="h-72 w-full mb-5 -mt-2"
              alt="courseImgOne"
            />
          );
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <UnitCard item={item} />}
        estimatedItemSize={100}
        getItemType={(item) => {
          return item.id;
        }}
        contentContainerClassName="pt-2 pb-10"
        showsVerticalScrollIndicator={false}
      />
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

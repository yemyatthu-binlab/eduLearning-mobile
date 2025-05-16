import UnitCard from "@/components/atoms/Courses/UnitCard/UnitCard";
import { courseModuleData } from "@/components/dummy";
import { DrawerMenu } from "@/components/template";
import { Image } from "@/components/ui/image";
import { VStack } from "@/components/ui/vstack";
import { FlashList } from "@shopify/flash-list";
import React from "react";

const CourseDetailOverview = () => {
  return (
    <DrawerMenu>
      <VStack className="flex-1">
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
      </VStack>
    </DrawerMenu>
  );
};
export default CourseDetailOverview;

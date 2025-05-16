import UnitCard from "@/components/atoms/Courses/UnitCard/UnitCard";
import { courseModuleData } from "@/components/dummy";
import { CourseInDrawerHeader, HeaderBar } from "@/components/molecules";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { GenericModalProps } from "@/types";
import { FlashList } from "@shopify/flash-list";
import React from "react";

const CourseDrawer = ({ isOpen, onClose }: GenericModalProps) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="lg" anchor="left">
      <DrawerBackdrop />
      <DrawerContent className="p-0 bg-slate-50">
        <DrawerHeader className="pt-14 pb-4 px-3 bg-white">
          <HeaderBar hasHomeIcon />
        </DrawerHeader>
        <CourseInDrawerHeader />
        <DrawerBody
          className="m-0 flex-1 bg-slate-100"
          showsVerticalScrollIndicator={false}
        >
          <FlashList
            data={courseModuleData}
            extraData={[]}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return <UnitCard item={item} onClose={onClose} />;
            }}
            estimatedItemSize={100}
            getItemType={(item) => {
              return item.id;
            }}
            contentContainerClassName="pt-2 pb-10"
            showsVerticalScrollIndicator={false}
          />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default CourseDrawer;

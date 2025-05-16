import { CourseModule, courseModuleData } from "@/components/dummy";
import { CourseInDrawerHeader, HeaderBar } from "@/components/molecules";
import { Card } from "@/components/ui/card";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { HStack } from "@/components/ui/hstack";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { GenericModalProps } from "@/types";
import { MaterialIcons } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { router } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

const CourseDrawer = ({ isOpen, onClose }: GenericModalProps) => {
  const renderItem = ({ item }: { item: CourseModule }) => {
    const routeTo = (item: CourseModule) => {
      if (item.title.includes("True / False")) {
        router.push("/(protected)/(home)/true-false");
      } else if (item.title.includes("Fill Blank")) {
        router.push("/(protected)/(home)/fill-blank");
      } else if (item.title.includes("Multiple Choice")) {
        router.push("/(protected)/(home)/multiple-choice");
      } else if (item.title.includes("Multiple-Choice-Image")) {
        router.push("/(protected)/(home)/multiple-choice-image");
      } else if (item.title.includes("Matching-Quiz")) {
        router.push("/(protected)/(home)/matching-quiz");
      } else {
        router.push("/(protected)/(home)/multiple-choice");
      }
    };
    return (
      <Pressable
        onPress={() => {
          routeTo(item);
          onClose();
        }}
      >
        <Card className="bg-white rounded-xl mx-3 mb-2 p-0 shadow-sm">
          <VStack className="p-4">
            <HStack className="items-center">
              <MaterialIcons name="menu-book" size={24} color={"#446CFC"} />
              <Text size="md" bold className="ml-3 flex-1">
                {item.title}
              </Text>
            </HStack>
            <HStack className="mt-2 items-center">
              <Progress
                value={Math.round(item.progress * 100)}
                size="xs"
                orientation="horizontal"
                className="w-[88%]"
              >
                <ProgressFilledTrack />
              </Progress>
              <Text size="sm" className="ml-2">
                {Math.round(item.progress * 100)}%
              </Text>
            </HStack>
          </VStack>
        </Card>
      </Pressable>
    );
  };
  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="lg" anchor="left">
      <DrawerBackdrop />
      <DrawerContent className="p-0 bg-white">
        <DrawerHeader className="pt-14 pb-4 px-3 bg-primary-shade-1">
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
            renderItem={renderItem}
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

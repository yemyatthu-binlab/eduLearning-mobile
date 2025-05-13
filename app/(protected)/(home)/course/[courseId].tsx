import { Unit, units } from "@/components/dummy/unit";
import { CourseInDrawerHeader } from "@/components/molecules";
import HeaderBar from "@/components/molecules/Home/HeaderBar/HeaderBar";
import { Card } from "@/components/ui/card";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { HStack } from "@/components/ui/hstack";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { Image } from "@/components/ui/image";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { MaterialIcons } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native";

const CourseDetailOverview = () => {
  const { courseId } = useLocalSearchParams();
  const [showDrawer, setShowDrawer] = useState(false);

  const renderItem = ({ item }: { item: Unit }) => (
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
  );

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
      <ScrollView
        contentContainerClassName="flex-grow"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require("@/assets/images/courses/course-img.png")}
          className="h-72 w-full"
          alt="courseImgOne"
        />
        <Card
          size="lg"
          variant="filled"
          className="flex-1 rounded-t-3xl -mt-32"
        >
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
          <Text bold center size="2xl" className="mb-80">
            Learn with Us! - {courseId}
          </Text>
        </Card>
      </ScrollView>

      <Drawer
        isOpen={showDrawer}
        onClose={() => {
          setShowDrawer(false);
        }}
        size="lg"
        anchor="left"
      >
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
              data={units}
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
    </VStack>
  );
};
export default CourseDetailOverview;

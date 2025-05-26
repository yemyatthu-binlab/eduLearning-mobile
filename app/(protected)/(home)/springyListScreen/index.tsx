import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import ThemeModal from "@/components/organisms/common/ThemeModal/ThemeModal";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import React, { useState } from "react";
import { Image, Pressable, View } from "react-native";

type springyListDataType = {
  id: number;
  title: string;
  description: string;
  image: string;
};

const springyListData: springyListDataType[] = [
  {
    id: 1,
    title: "Item One",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
    image:
      "https://static.coassemble.com/uploads/unit/266018/tile/3965406/873dee1dde8de22d20b6ac84125140779cd4e40c.jpeg",
  },
  {
    id: 2,
    title: "Item Two",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
    image:
      "https://cdn.coassemble.com/upload/11729/image/e99dd2cd-88a8-46c3-ad9b-f8a61e67a6cf.jpg",
  },
  {
    id: 3,
    title: "Item Three",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
    image:
      "https://cdn.coassemble.com/upload/11729/image/e830fade-2cb6-4659-9338-78588e1507e2.jpg",
  },
];

const SpringyListScreen = () => {
  const [selectedItem, setSelectedItem] = useState(springyListData[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <View className="px-8 pb-14 bg-white">
          <Text bold size="3xl">
            Springy List Screen
          </Text>
          <Text className="pt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus
            vulputate enim in elementum. Suspendisse ligula ex.
          </Text>
        </View>
        <View className="flex-1 bg-slate-100 px-5 pt-10">
          {springyListData.map((item) => (
            <Pressable
              key={item.id}
              className="bg-white p-5 rounded-lg mb-2 shadow-sm my-3"
              onPress={() => {
                setSelectedItem(item);
                setIsDrawerOpen(true);
              }}
            >
              <Text className="text-lg font-semibold">{item.title}</Text>
            </Pressable>
          ))}
        </View>
        {isDrawerOpen && (
          <ThemeModal
            type="simple"
            position="bottom"
            visible={isDrawerOpen}
            onClose={() => {
              setIsDrawerOpen(false);
            }}
          >
            <View className="mx-2">
              <Text bold size="lg">
                {selectedItem.title}
              </Text>
              <Text>{selectedItem.description}</Text>
              <Image
                source={{
                  uri: selectedItem.image,
                }}
                className="w-full h-[380] rounded-xl my-5 bg-slate-100"
              />
            </View>
          </ThemeModal>
        )}
      </View>
      <LessonBottomBar currentLessonid={7} disableShadow={true} />
    </DrawerMenu>
  );
};

export default SpringyListScreen;

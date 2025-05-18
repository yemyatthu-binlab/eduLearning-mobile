import { CourseModule } from "@/components/dummy";
import { Card } from "@/components/ui/card";
import { HStack } from "@/components/ui/hstack";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { isIOS } from "@/utils/helper";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

const UnitCard = ({
  item,
  onClose,
}: {
  item: CourseModule;
  onClose?: () => void;
}) => {
  return (
    <Pressable
      onPress={() => {
        router.push({
          pathname: item.pathName,
        });
        onClose && onClose();
      }}
    >
      <Card
        className={`bg-white rounded-xl mx-3 mb-2 p-0 ${
          isIOS ? "shadow-sm" : "shadow-md"
        }`}
      >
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

export default UnitCard;

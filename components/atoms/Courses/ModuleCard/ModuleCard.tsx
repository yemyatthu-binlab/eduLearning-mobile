import { IModule, IScreen } from "@/api/types/modules";
import {
  Accordion,
  AccordionContent,
  AccordionContentText,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionTitleText,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HStack } from "@/components/ui/hstack";
import { AddIcon, RemoveIcon } from "@/components/ui/icon";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { memo } from "react";
import { View } from "react-native";
import SeparateLine from "../../Common/SeparateLine";

const getScreenTitle = (screen: IScreen): string => {
  switch (screen.type) {
    case "ACCORDION":
      return screen.accordion[0]?.title || "";
    case "VOCLESSONPHOTO":
      return screen.vocLessonPhoto?.[0]?.title || "";
    case "BLANK":
      return screen.blank?.[0]?.title || "";
    case "FLASHCARD":
      return screen.flashCard?.[0]?.title || "";
    case "SPRINGLIST":
      return screen.springList?.[0]?.title || "";
    case "QUIZ":
      return screen.questions?.[0]?.title || "";
    default:
      return "";
  }
};

const ModuleCard = ({
  item,
  index,
  onClose,
}: {
  item: IModule;
  index: number;
  onClose?: () => void;
}) => {
  const router = useRouter();

  const handlePress = () => {
    onClose && onClose();

    if (!item.screens || item.screens.length === 0) {
      // e.g. show toast: "No screens for this module."
      console.log("No screens for this module.");
      return;
    }

    const firstScreen = item.screens[0];

    switch (firstScreen.type) {
      case "ACCORDION":
        router.push({
          pathname: "/accordian/[id]",
          params: { id: firstScreen.id },
        });
        break;

      case "BLANK":
        router.push("/blank");
        break;

      // case "QUIZ":
      //   router.push(`/quiz/${firstScreen.id}`);
      //   break;

      // case "FLASHCARD":
      //   router.push(`/flashcard/${firstScreen.id}`);
      //   break;

      // case "SPRINGLIST":
      //   router.push(`/springlist/${firstScreen.id}`);
      //   break;

      default:
        // fallback to generic module detail page
        router.push("/blank");
        break;
    }
  };
  return (
    <Accordion
      size="md"
      variant="filled"
      type="single"
      isCollapsible={true}
      isDisabled={item.screens.length === 0}
      className="mb-6 w-[90%] bg-transparent self-center"
    >
      <AccordionItem value={index.toString()} className="rounded-xl py-2">
        <AccordionHeader>
          <AccordionTrigger>
            {({ isExpanded }: { isExpanded: boolean }) => {
              return (
                <View className="flex-1">
                  <View className="flex-1 flex-row items-center justify-between">
                    {isExpanded ? (
                      <AccordionIcon as={RemoveIcon} />
                    ) : (
                      <AccordionIcon as={AddIcon} />
                    )}
                    <HStack className="items-center ml-4">
                      <MaterialIcons
                        name="menu-book"
                        size={24}
                        color={"#446CFC"}
                      />
                      <AccordionTitleText className="ml-3">
                        {item.title}
                      </AccordionTitleText>
                    </HStack>
                  </View>
                  <HStack className="mt-2 items-center">
                    <Progress
                      value={Math.round(item.course.progressPercent * 100)}
                      size="xs"
                      orientation="horizontal"
                      className="w-[88%]"
                    >
                      <ProgressFilledTrack />
                    </Progress>
                    <Text size="sm" className="ml-2">
                      {Math.round(item.course.progressPercent * 100)}%
                    </Text>
                  </HStack>
                </View>
              );
            }}
          </AccordionTrigger>
        </AccordionHeader>
        {item.screens && item.screens.length > 0 ? (
          item.screens.map((screen, index) => {
            const title = getScreenTitle(screen);
            return (
              <AccordionContent key={index}>
                <AccordionContentText onPress={handlePress}>
                  {title ?? ""}
                </AccordionContentText>
                <SeparateLine />
              </AccordionContent>
            );
          })
        ) : (
          <></>
        )}
      </AccordionItem>
    </Accordion>
  );
};

export default memo(ModuleCard);

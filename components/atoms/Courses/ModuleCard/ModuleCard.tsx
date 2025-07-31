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
import { useGetCourseProgress } from "@/hooks/queries/course.queries";
import { useAuthStore } from "@/store/authStore";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { memo, useMemo } from "react";
import { View } from "react-native";
import colors from "tailwindcss/colors";

export const getScreenTitle = (screen: IScreen): string => {
  switch (screen.type) {
    case "ACCORDION":
      return screen.accordion?.[0]?.title || "";
    case "VOCLESSONLIST":
      return screen.vocLessonList?.[0]?.title || "";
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
    case "COVER":
      return screen.cover?.[0]?.title || "";
    case "SLIDESHOW":
      return screen.slideShow?.[0]?.title || "";
    case "VIDEO":
      return screen.video?.[0]?.title || "";
    case "DOCUMENT":
      return screen.document?.[0]?.title || "";
    default:
      return "";
  }
};

const ModuleCard = ({
  item,
  index,
  onClose,
  courseId,
}: {
  item: IModule;
  index: number;
  courseId: string;
  onClose?: () => void;
}) => {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { data: courseProgress } = useGetCourseProgress({
    courseId,
    userId: user?.id || "",
    enabled: !!courseId && !!user?.id,
  });

  const handlePress = (screen: IScreen) => {
    onClose?.();

    router.replace({
      pathname: "/screen/[id]",
      params: { id: screen.id, courseId },
    });
  };

  const moduleProgress = useMemo(() => {
    return courseProgress?.modules.find(
      (module) => module.moduleId === item.id
    );
  }, [courseProgress, item.id]);

  const completedScreensMap = useMemo(() => {
    const map: { [screenId: string]: boolean } = {};
    if (moduleProgress?.screens) {
      for (const screenProgress of moduleProgress.screens) {
        if (screenProgress.isCompleted) {
          map[screenProgress.screenId] = true;
        }
      }
    }
    return map;
  }, [moduleProgress]);

  const progressPercent = Math.round(moduleProgress?.progressPercent || 0);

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
                      <AccordionTitleText
                        className={`ml-3 active:opacity-75 ${
                          isContainMyanmarTextAndIos(item.title || "")
                            ? "pt-3"
                            : "pt-0"
                        }`}
                      >
                        {item.title}
                      </AccordionTitleText>
                    </HStack>
                  </View>
                  <HStack className="mt-2 items-center">
                    <Progress
                      value={progressPercent == 0 ? 2 : progressPercent}
                      size="sm"
                      orientation="horizontal"
                      className="w-[88%] rounded-md"
                    >
                      <ProgressFilledTrack />
                    </Progress>
                    <Text size="sm" className="ml-2">
                      {progressPercent}%
                    </Text>
                  </HStack>
                </View>
              );
            }}
          </AccordionTrigger>
        </AccordionHeader>

        {item.screens && item.screens.length > 0 ? (
          item.screens.map((screen, screenIndex) => {
            const title = getScreenTitle(screen);
            const isCompleted = !!completedScreensMap[screen.id];

            return (
              <AccordionContent key={screenIndex}>
                <View className="flex-row items-center my-3 justify-between pr-4">
                  <View className="flex-1">
                    <AccordionContentText
                      onPress={() => handlePress(screen)}
                      className={`${
                        isContainMyanmarTextAndIos(title || "")
                          ? "pt-2"
                          : "pt-0"
                      }`}
                    >
                      {title ?? ""}
                    </AccordionContentText>
                  </View>
                  {isCompleted ? (
                    <MaterialIcons
                      name="check-circle"
                      size={20}
                      color={colors.green[500]}
                      className="ml-2"
                    />
                  ) : (
                    <MaterialIcons
                      name="radio-button-unchecked"
                      size={20}
                      color={colors.gray[400]}
                      className="ml-2"
                    />
                  )}
                </View>
                {/* <SeparateLine /> */}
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

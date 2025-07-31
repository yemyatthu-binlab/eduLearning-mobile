import { IAccordion, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
import AudioPlayer from "@/components/atoms/Lessons/AudioPlayer/AudioPlayer";
import { DrawerMenu } from "@/components/template";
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
import { Text } from "@/components/ui/text";
import { isContainMyanmarTextAndIos } from "@/utils/helper";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ScrollView, View } from "react-native";

interface AccordionScreenProps {
  screenData?: IAccordion[];
}
const AccordianScreen = ({
  screenData,
  onNext,
  nextScreenTitle,
  isLastScreen,
}: AccordionScreenProps & IScreenNavProp) => {
  const lesson = screenData?.[0];
  const [isAudioPlaying, setIsAudioPlaying] = useState(true);

  const renderPlusIcon = () => {
    return (
      <View className="bg-blue-500 rounded-full p-2 mr-2">
        <Ionicons name="add-outline" size={20} color={"#fff"} />
      </View>
    );
  };

  const renderMinusIcon = () => {
    return (
      <View className="bg-blue-500 rounded-full p-2 mr-2">
        <Ionicons name="close-outline" size={20} color={"#fff"} />
      </View>
    );
  };

  return (
    <DrawerMenu>
      <View className="flex-1 bg-slate-100">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="px-8 pt-20  pb-10 bg-white relative">
            <Text
              bold
              size="3xl"
              className={`${
                isContainMyanmarTextAndIos(lesson?.title || "")
                  ? "pt-8"
                  : "pt-2"
              }`}
            >
              {screenData?.[0]?.title || "Accordion Scrßeen"}
            </Text>
            {screenData?.[0]?.desc ? (
              <Text className="pt-3">{screenData?.[0]?.desc}</Text>
            ) : null}
            <AudioPlayer audioUri={lesson?.audioLink} />
          </View>
          <View className="flex-1 bg-slate-100">
            <Accordion className="m-5 w-[90%] max-w-[640px] bg-transparent">
              {screenData?.[0]?.items?.map((item, index) => {
                return (
                  <AccordionItem
                    value={index.toString()}
                    className="rounded-lg p-2 mb-5"
                    key={index}
                  >
                    <AccordionHeader>
                      <AccordionTrigger className="focus:web:rounded-lg">
                        {({ isExpanded }: { isExpanded: boolean }) => {
                          return (
                            <>
                              {isExpanded ? (
                                <AccordionIcon
                                  as={renderMinusIcon}
                                  className="mr-3"
                                />
                              ) : (
                                <AccordionIcon
                                  as={renderPlusIcon}
                                  className="mr-3"
                                />
                              )}
                              <AccordionTitleText
                                className={`${
                                  isContainMyanmarTextAndIos(
                                    lesson?.title || ""
                                  )
                                    ? "pt-3"
                                    : "pt-1"
                                }`}
                              >
                                {item.title}
                              </AccordionTitleText>
                            </>
                          );
                        }}
                      </AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent className="ml-9">
                      <AccordionContentText
                        className={`${
                          isContainMyanmarTextAndIos(lesson?.title || "")
                            ? "pt-4"
                            : "pt-1"
                        }`}
                      >
                        {item.desc}
                      </AccordionContentText>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </View>
        </ScrollView>
        <LessonBottomBar
          onPressNext={onNext}
          title={nextScreenTitle}
          isLastScreen={isLastScreen}
          disableShadow
        />
      </View>
    </DrawerMenu>
  );
};

export default AccordianScreen;

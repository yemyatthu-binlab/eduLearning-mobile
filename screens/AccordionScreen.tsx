import { IAccordion, IScreenNavProp } from "@/api/types/modules";
import LessonBottomBar from "@/components/atoms/Common/LessonBottomBar/LessonBottomBar";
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
import { PlayIcon } from "@/icon/Home/home.icon";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import React, { useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import colors from "tailwindcss/colors";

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
  const player = useAudioPlayer(lesson?.audioLink);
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

  const handlePlayPause = () => {
    if (!player) return;

    const isPlaying = !isAudioPlaying;
    setIsAudioPlaying(isPlaying);
    if (Math.floor(player.currentTime) === Math.floor(player.duration)) {
      player.seekTo(0);
    }
    isPlaying ? player.play() : player.pause();
  };
  return (
    <DrawerMenu>
      <View className="flex-1 bg-slate-100">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="px-8 pt-20  pb-14 bg-white relative">
            <TouchableOpacity
              onPress={handlePlayPause}
              className="absolute right-6 mt-8 p-2 rounded-lg"
            >
              {isAudioPlaying ? (
                <Ionicons
                  name="pause-outline"
                  size={22}
                  color={colors.blue[500]}
                />
              ) : (
                <PlayIcon width={25} height={25} fill={colors.slate[500]} />
              )}
            </TouchableOpacity>
            <Text bold size="3xl">
              {screenData?.[0]?.title || "Accordion Screen"}
            </Text>
            {screenData?.[0]?.desc ? (
              <Text className="pt-3">{screenData?.[0]?.desc}</Text>
            ) : null}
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
                              <AccordionTitleText>
                                {item.title}
                              </AccordionTitleText>
                            </>
                          );
                        }}
                      </AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent className="ml-9">
                      <AccordionContentText>{item.desc}</AccordionContentText>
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

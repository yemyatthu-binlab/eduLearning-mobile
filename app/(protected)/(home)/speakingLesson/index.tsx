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
import { ChevronDownIcon, ChevronUpIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, View } from "react-native";

const speakingLessonData = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit amet ? ",
    description: "Lorem ipsum dolor sit amet",
    roman: "lorem-ipsum",
  },
  {
    id: 2,
    title: "Cras tempus vulputate enim in ?",
    description: "consectetur adipiscing elit",
    roman: "cras-tempus",
  },
  {
    id: 3,
    title: "rhoncus vel nibh cursus, venenatis ullamcorper?",
    description: "rhoncus vel nibh cursus",
    roman: "rhoncus-vel-nibh",
  },
  {
    id: 4,
    title: "rhoncus vel nibh cursus, venenatis ullamcorper?",
    description: "rhoncus vel nibh cursus",
    roman: "rhoncus-vel-nibh",
  },
];

const SpeakingLessonScreen = () => {
  const renderMinusIcon = () => {
    return (
      <View className="bg-blue-500 rounded-full p-2 mr-2">
        <Ionicons name="mic" size={20} color={"#fff"} />
      </View>
    );
  };
  return (
    <DrawerMenu>
      <View className="flex-1 pt-20">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View className="px-8 pb-14 bg-white">
            <Text bold size="3xl">
              Speaking Lesson Screen
            </Text>
            <Text className="pt-3">
              Cras tempus vulputate enim in elementum consectetur adipiscing
              elit. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis
              ullamcorper ligula.
            </Text>
          </View>
          <View className="flex-1 bg-slate-100">
            <Accordion className="m-5 w-[90%] max-w-[640px] bg-transparent">
              {speakingLessonData.map((item, index) => {
                return (
                  <AccordionItem
                    value={index.toString()}
                    className="rounded-lg p-2 mb-5"
                    key={index}
                  >
                    <AccordionHeader>
                      <AccordionTrigger>
                        {({ isExpanded }: { isExpanded: boolean }) => {
                          return (
                            <>
                              <AccordionIcon as={renderMinusIcon} />
                              <AccordionTitleText>
                                {item.title}
                              </AccordionTitleText>
                              {isExpanded ? (
                                <AccordionIcon
                                  as={ChevronUpIcon}
                                  className="ml-3"
                                />
                              ) : (
                                <AccordionIcon
                                  as={ChevronDownIcon}
                                  className="ml-3"
                                />
                              )}
                            </>
                          );
                        }}
                      </AccordionTrigger>
                    </AccordionHeader>
                    <AccordionContent className="items-center">
                      <AccordionContentText className="font-poppins-semibold">
                        {item.description}
                      </AccordionContentText>
                      <Ionicons
                        name="volume-high"
                        size={20}
                        color="orange"
                        className="my-2"
                      />
                      <AccordionContentText className="text-sm">
                        {item.roman}
                      </AccordionContentText>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </View>
        </ScrollView>
      </View>

      <LessonBottomBar currentLessonid={15} />
    </DrawerMenu>
  );
};

export default SpeakingLessonScreen;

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
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { View } from "react-native";

const accoridanData = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit amet ? ",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
  },
  {
    id: 2,
    title: "Cras tempus vulputate enim in ?",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
  },
  {
    id: 3,
    title: "rhoncus vel nibh cursus, venenatis ullamcorper ligula ?",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus vel nibh cursus, venenatis ullamcorper ligula",
  },
];

const AccordianScreen = () => {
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
      <View className="flex-1 pt-32">
        <View className="px-8 pb-14 bg-white">
          <Text bold size="3xl">
            Accordian Screen
          </Text>
          <Text className="pt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras tempus
            vulputate enim in elementum. Suspendisse ligula ex.
          </Text>
        </View>
        <View className="flex-1 bg-slate-100">
          <Accordion className="m-5 w-[90%] max-w-[640px] bg-transparent">
            {accoridanData.map((item, index) => {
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
                    <AccordionContentText>
                      {item.description}
                    </AccordionContentText>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </View>
      </View>
      <LessonBottomBar currentLessonid={6} disableShadow={true} />
    </DrawerMenu>
  );
};

export default AccordianScreen;

import { useGetScreenById } from "@/api/queries";
import { AppLoading } from "@/components/atoms";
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
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { View } from "react-native";

const AccordianScreen = () => {
  const { id } = useLocalSearchParams();

  const { data, isSuccess } = useGetScreenById({ id: id as string });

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
      {!isSuccess ? (
        <View className="flex-1">
          <AppLoading />
        </View>
      ) : (
        <>
          <View className="flex-1 pt-20">
            <View className="px-8 pb-14 bg-white">
              <Text bold size="3xl">
                {data.data.accordion[0]?.title || "Accordion Screen"}
              </Text>
              {data.data.accordion[0]?.desc ? (
                <Text className="pt-3">{data.data.accordion[0]?.desc}</Text>
              ) : null}
            </View>
            <View className="flex-1 bg-slate-100">
              <Accordion className="m-5 w-[90%] max-w-[640px] bg-transparent">
                {data.data.accordion[0]?.items?.map((item, index) => {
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
          </View>
          <LessonBottomBar currentLessonid={6} disableShadow={true} />
        </>
      )}
    </DrawerMenu>
  );
};

export default AccordianScreen;

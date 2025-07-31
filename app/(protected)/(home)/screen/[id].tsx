import useGetInfiniteModules from "@/api/queries/useGetInfiniteModules";
import useGetScreenById from "@/api/queries/useGetScreenById";
import { AppLoading } from "@/components/atoms";
import { getScreenTitle } from "@/components/atoms/Courses/ModuleCard/ModuleCard";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { CourseContext } from "@/context/CourseContext";
import { useTrackProgress } from "@/hooks/mutation/course.mutation";
import AccordionScreen from "@/screens/AccordionScreen";
import FillInBlankImage from "@/screens/PopQuiz/FillBlankImageScreen";
import FillInBlank from "@/screens/PopQuiz/FillBlankScreen";
import ImageChoiceScreen from "@/screens/PopQuiz/ImageChoiceScreen";
import MatchingQuizScreen from "@/screens/PopQuiz/MatchingQuizScreen";
import MultipleChoiceScreen from "@/screens/PopQuiz/MultipleChoiceScreen";
import RearrangeQuizScreen from "@/screens/PopQuiz/RearrangeQuizScreen";
import TrueFalseQuizScreen from "@/screens/PopQuiz/TrueFalseQuizScreen";
import { useAuthStore } from "@/store/authStore";
import { trimStr } from "@/utils/helper";
import { useFocusEffect } from "@react-navigation/native";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo } from "react";
import { BackHandler, View } from "react-native";
import BlankScreen from "../blank";
import CoverScreen from "../coverScreen/[id]";
import DocumentScreen from "../documentScreen";
import FlashCard from "../flashcardScreen/[id]";
import SlideshowScreen from "../slideshowScreen";
import SpringyListScreen from "../springyListScreen";
import VideoScreen from "../videoScreen";
import VocabLesson from "../vocabLesson";
import VocLessonPhotoScreen from "../vocabLessonPhoto";

const ScreenPage = () => {
  // const navigation = useNavigation();
  const { id, courseId } = useLocalSearchParams<{
    id: string;
    courseId: string;
  }>();

  const user = useAuthStore((state) => state.user);
  const trackProgressMutation = useTrackProgress();

  const {
    data: screenApiData,
    isLoading: isScreenLoading,
    isSuccess: isScreenSuccess,
  } = useGetScreenById({ id });

  useEffect(() => {
    return () => {
      if (user?.id && courseId && screenApiData?.data?.moduleId && id) {
        trackProgressMutation.mutate({
          userId: user.id,
          payload: {
            courseId,
            moduleId: screenApiData.data.moduleId,
            screenId: id,
          },
        });
      }
    };
  }, [user, courseId, id, screenApiData, trackProgressMutation]);

  const { data: modulesApiData, isLoading: areModulesLoading } =
    useGetInfiniteModules({ courseId });

  const { nextScreen, nextScreenTitle, isLastScreen } = useMemo(() => {
    if (!modulesApiData?.pages) {
      return {
        nextScreen: null,
        nextScreenTitle: "Loading...",
        isLastScreen: false,
      };
    }

    const allScreens = modulesApiData.pages
      .flatMap((page) => page.data)
      .flatMap((module) => module.screens);

    if (allScreens.length === 0) {
      return {
        nextScreen: null,
        nextScreenTitle: "Finish",
        isLastScreen: true,
      };
    }

    const currentIndex = allScreens.findIndex((screen) => screen.id === id);

    if (currentIndex === -1) {
      return {
        nextScreen: null,
        nextScreenTitle: "Finish",
        isLastScreen: true,
      };
    }

    const next = allScreens[currentIndex + 1];
    const isLast = !next;

    return {
      nextScreen: next || null,
      nextScreenTitle: next
        ? trimStr(getScreenTitle(next), 25)
        : "Finish Course",
      isLastScreen: isLast,
    };
  }, [modulesApiData, id]);

  const handleNext = () => {
    if (isLastScreen) {
      router.replace("/(protected)/(home)");
    } else if (nextScreen) {
      router.replace({
        pathname: `/screen/[id]`,
        params: { id: nextScreen.id, courseId },
      });
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        router.replace("/(protected)/(home)");
        return true;
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );
      return () => subscription.remove();
    }, [])
  );

  // useEffect(() => {
  //   const gestureHandler = navigation.addListener(
  //     "didBlur",
  //     gestureEndListener
  //   );
  //   return () => {
  //     gestureHandler.remove();
  //   };
  // }, []);

  // navigation.addListener("beforeRemove", (e) => {
  //   e.preventDefault();
  // });

  if (isScreenLoading || areModulesLoading) {
    return (
      <DrawerMenu>
        <View className="flex-1">
          <AppLoading />
        </View>
      </DrawerMenu>
    );
  }

  if (!isScreenSuccess || !screenApiData?.data) {
    return (
      <DrawerMenu>
        <View className="flex-1 justify-center items-center">
          <Text center size="xl" className="text-error-700">
            No data found for this screen.
          </Text>
        </View>
      </DrawerMenu>
    );
  }

  const screenData = screenApiData.data;

  const navigationProps = {
    onNext: handleNext,
    nextScreenTitle,
    isLastScreen,
  };

  return (
    <CourseContext.Provider value={{ courseId }}>
      {(() => {
        switch (screenData.type) {
          case "ACCORDION":
            return (
              <AccordionScreen
                screenData={screenData.accordion}
                {...navigationProps}
              />
            );
          case "COVER":
            return (
              <CoverScreen screenData={screenData.cover} {...navigationProps} />
            );
          case "FLASHCARD":
            return (
              <FlashCard
                screenData={screenData.flashCard}
                {...navigationProps}
              />
            );
          case "SPRINGLIST":
            return (
              <SpringyListScreen
                screenData={screenData.springList}
                {...navigationProps}
              />
            );
          case "SLIDESHOW":
            return (
              <SlideshowScreen
                screenData={screenData.slideShow}
                {...navigationProps}
              />
            );
          case "DOCUMENT":
            return (
              <DocumentScreen
                screenData={screenData.document}
                {...navigationProps}
              />
            );
          case "VOCLESSONLIST":
            return (
              <VocabLesson
                screenData={screenData.vocLessonList}
                {...navigationProps}
              />
            );
          case "VOCLESSONPHOTO":
            return (
              <VocLessonPhotoScreen
                screenData={screenData.vocLessonPhoto}
                {...navigationProps}
              />
            );
          case "VIDEO":
            return (
              <VideoScreen screenData={screenData.video} {...navigationProps} />
            );

          case "BLANK":
            return (
              <BlankScreen screenData={screenData.blank} {...navigationProps} />
            );
          case "QUIZ":
            const questionType =
              screenData.questions?.[0]?.questions?.[0]?.type;
            const quizProps = { screen: screenData, ...navigationProps };
            if (questionType === "TRUE_FALSE")
              return (
                <TrueFalseQuizScreen {...quizProps} {...navigationProps} />
              );
            if (questionType === "MULTIPLE_CHOICE")
              return (
                <MultipleChoiceScreen {...quizProps} {...navigationProps} />
              );

            if (questionType === "FILL_IN_THE_BLANK")
              return <FillInBlank {...quizProps} {...navigationProps} />;

            if (questionType === "FILL_IN_THE_BLANK_IMAGE")
              return <FillInBlankImage {...quizProps} {...navigationProps} />;

            if (questionType === "IMAGE_CHOICE")
              return <ImageChoiceScreen {...quizProps} {...navigationProps} />;

            if (questionType === "MATCHING")
              return <MatchingQuizScreen {...quizProps} {...navigationProps} />;
            if (questionType === "REARRANGE")
              return (
                <RearrangeQuizScreen {...quizProps} {...navigationProps} />
              );
            return (
              <DrawerMenu>
                <VStack className="flex-1 justify-center items-center">
                  <Text center>It's a little empty in here!</Text>
                </VStack>
              </DrawerMenu>
            );
          default:
            return (
              <DrawerMenu>
                <VStack className="flex-1 justify-center items-center">
                  <Text>Unsupported screen type: {screenData.type}</Text>
                </VStack>
              </DrawerMenu>
            );
        }
      })()}
    </CourseContext.Provider>
  );
};

export default ScreenPage;

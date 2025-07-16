import useGetScreenById from "@/api/queries/useGetScreenById";
import { AppLoading } from "@/components/atoms";
import { DrawerMenu } from "@/components/template";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import AccordionScreen from "@/screens/AccordionScreen";
import MatchingQuizScreen from "@/screens/PopQuiz/MatchingQuizScreen";
import RearrangeQuizScreen from "@/screens/PopQuiz/RearrangeQuizScreen";
import TrueFalseQuizScreen from "@/screens/PopQuiz/TrueFalseQuizScreen";
import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import CoverScreen from "../coverScreen/[id]";
import FlashCard from "../flashcardScreen/[id]";
import SlideshowScreen from "../slideshowScreen";
import SpringyListScreen from "../springyListScreen";
import VideoScreen from "../videoScreen";
import VocLessonScreen from "../vocLesson";

const ScreenPage = () => {
  const { id } = useLocalSearchParams();
  console.log("id::", id);

  const { data, isLoading, isSuccess } = useGetScreenById({
    id: id as string,
  });

  if (isLoading) {
    return (
      <DrawerMenu>
        <View className="flex-1">
          <AppLoading />
        </View>
      </DrawerMenu>
    );
  }

  if (!isSuccess || !data?.data) {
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

  const screenData = data.data;

  switch (screenData.type) {
    case "ACCORDION":
      return <AccordionScreen screenData={screenData.accordion} />;

    case "COVER":
      return <CoverScreen screenData={screenData.cover} />;

    case "FLASHCARD":
      return <FlashCard screenData={screenData.flashCard} />;

    case "SPRINGLIST":
      return <SpringyListScreen screenData={screenData.springList} />;

    case "SLIDESHOW":
      return <SlideshowScreen screenData={screenData.slideShow} />;

    case "VOCLESSONLIST":
      return <VocLessonScreen screenData={screenData.vocLessonPhoto} />;

    case "VOCLESSONPHOTO":
      return <VocLessonScreen screenData={screenData.vocLessonPhoto} />;

    case "VIDEO":
      return <VideoScreen screenData={screenData.video} />;

    case "QUIZ":
      const questionType = screenData.questions?.[0]?.questions?.[0]?.type;

      if (questionType === "TRUE_FALSE") {
        return <TrueFalseQuizScreen screen={screenData} />;
      }

      if (questionType === "MATCHING") {
        return <MatchingQuizScreen screen={screenData} />;
      }

      if (questionType === "REARRANGE") {
        return <RearrangeQuizScreen screen={screenData} />;
      }

      return (
        <DrawerMenu>
          <VStack className="flex-1 justify-center items-center">
            <Text>Unsupported quiz type: {questionType}</Text>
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
};

export default ScreenPage;

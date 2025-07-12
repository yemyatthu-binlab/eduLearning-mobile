import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type Props = {
  img: string;
  title: string;
  onGotIt: (id: number) => void;
  onTryLater: (id: number, callback?: () => void) => void;
  currentIndex: number;
  activeIndex: number;
};

const FlashCardItem = ({
  img,
  title,
  onGotIt,
  onTryLater,
  currentIndex,
  activeIndex,
}: Props) => {
  const flipRotation = useSharedValue(0);
  const [isFlipped, setIsFlipped] = React.useState(false);
  const baseRotation =
    currentIndex === activeIndex ? 0 : currentIndex % 2 === 0 ? 7 : -7;

  const toggleFlip = (callback?: () => void) => {
    const targetValue = isFlipped ? 0 : 180;
    flipRotation.value = withTiming(
      targetValue,
      { duration: 500 },
      (finished) => {
        if (finished && callback) callback();
      }
    );
    setIsFlipped(!isFlipped);
  };

  const frontAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotateY: `${flipRotation.value}deg` },
      { rotateZ: `${baseRotation}deg` },
      { perspective: 1000 },
    ],
    opacity: flipRotation.value < 90 ? 1 : 0,
  }));

  const backAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotateY: `${flipRotation.value + 180}deg` },
      { perspective: 1000 },
    ],
    opacity: flipRotation.value >= 90 ? 1 : 0,
  }));

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      className="flex-1 items-center justify-center"
    >
      <View className="w-[70%] h-[60%]">
        <Animated.View
          renderToHardwareTextureAndroid={true}
          className="w-full h-full rounded-xl bg-white absolute"
          style={[
            frontAnimatedStyle,
            {
              shadowColor: "#000000d1",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.51,
              shadowRadius: 13.16,
              elevation: 20,
              zIndex: isFlipped ? 0 : 1,
            },
          ]}
        >
          <Image
            source={{ uri: img }}
            className="w-full h-[150] bg-slate-50 rounded-tr-2xl rounded-tl-2xl"
          />
          <ScrollView className="p-4" showsVerticalScrollIndicator={false}>
            <Text size="2xl" className="font-bold">
              {title}
            </Text>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
              tempus vulputate enim in elementum. Suspendisse ligula ex, rhoncus
              vel nibh cursus, venenatis ullamcorper ligula. Praesent
              sollicitudin mi id tortor sollicitudin, vitae sagittis ex aliquam.
            </Text>
          </ScrollView>
          <Pressable
            onPress={() => toggleFlip()}
            className="self-center p-4 active:opacity-80"
          >
            <Ionicons name="sync-outline" size={20} color={"#000"} />
          </Pressable>
        </Animated.View>

        <Animated.View
          className="w-full h-full rounded-xl bg-white absolute backface-hidden justify-center items-end p-5 flex-row gap-5"
          style={[
            backAnimatedStyle,
            {
              shadowColor: "#000000d1",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.51,
              shadowRadius: 13.16,
              elevation: 20,
            },
          ]}
        >
          <Pressable
            className="bg-gray-200 p-3 rounded-2xl active:opacity-80"
            onPress={() =>
              onTryLater(currentIndex, () => {
                flipRotation.value = withTiming(0, { duration: 300 });
              })
            }
          >
            <Text size="lg" className="text-center text-black">
              Try Later
            </Text>
          </Pressable>
          <Pressable
            className="bg-blue-500  p-3 rounded-2xl active:opacity-80 pr-10"
            onPress={() => onGotIt(currentIndex)}
          >
            <Text size="lg" className="text-center text-white">
              Got It
            </Text>
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              className="absolute top-[13] right-2"
              color={"#fff"}
            />
          </Pressable>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

export default FlashCardItem;

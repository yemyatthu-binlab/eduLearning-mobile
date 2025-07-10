import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="course/[courseId]" />
      <Stack.Screen name="accordian/[id]" />
      <Stack.Screen name="blank/index" />
      <Stack.Screen name="multiple-choice/index" />
      <Stack.Screen name="true-false/index" />
      <Stack.Screen name="fill-blank/index" />
      <Stack.Screen name="multiple-choice-image/index" />
      <Stack.Screen name="matching-quiz/index" />
      <Stack.Screen name="rearrange/index" />
    </Stack>
  );
}

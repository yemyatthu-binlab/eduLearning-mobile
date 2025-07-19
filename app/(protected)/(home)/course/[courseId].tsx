import { useGetInfiniteModules } from "@/api/queries";
import { IModule } from "@/api/types/modules";
import {
  AppLoading,
  DataNotFound,
  ModuleCard,
  SeparateLine,
} from "@/components/atoms";
import { DrawerMenu } from "@/components/template";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { GET_INFINITE_MODULES_QUERY_KEY } from "@/constants/queryKeys";
import { MaterialIcons } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React, { useCallback } from "react";
import { View } from "react-native";

const CourseDetailOverview = () => {
  const { courseId } = useLocalSearchParams();

  const queryClient = useQueryClient();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isRefetching,
    refetch,
  } = useGetInfiniteModules({ courseId: courseId as string });

  const modules = data?.pages.flatMap((page) => page.data) || [];

  const courseTitle = modules[0]?.course?.title || "";
  const courseImageUrl = modules[0]?.course?.imageUrl || "";

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefresh = () => {
    queryClient.setQueryData([GET_INFINITE_MODULES_QUERY_KEY, { courseId }], {
      pages: [],
      pageParams: [],
    });

    refetch();
  };

  const renderItem = useCallback(
    ({ item, index }: { item: IModule; index: number }) => (
      <ModuleCard item={item} index={index} courseId={courseId as string} />
    ),
    []
  );
  return (
    <DrawerMenu courseId={courseId}>
      {isLoading ? (
        <View className="flex-1 ">
          <AppLoading />
        </View>
      ) : (
        <VStack className="flex-1 bg-[#fafafa]">
          <Image
            source={
              courseImageUrl
                ? { uri: courseImageUrl }
                : require("@/assets/images/courses/course-img.png")
            }
            className="h-48 w-full mb-5"
            alt="courseImgOne"
          />
          <View className="flex-1 rounded-t-3xl shadow-sm bg-[#fafafa] -mt-10">
            {modules.length > 0 && (
              <VStack className="mx-8 mt-2">
                <Text size="3xl" bold className="my-4 text-black">
                  {courseTitle}
                </Text>
                <View className="flex-row items-center mb-2">
                  <MaterialIcons name="menu-book" size={30} />
                  <Text size="lg" className="flex-1 ml-3">
                    {modules.length} modules
                  </Text>
                </View>
                <SeparateLine />
              </VStack>
            )}
            <View className="flex-1  mx-1 my-5 py-2 rounded-3xl">
              <FlashList
                data={modules}
                extraData={[]}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.2}
                refreshing={isRefetching}
                onRefresh={handleRefresh}
                ListHeaderComponent={() => {
                  return (
                    <Text size="xl" bold className="mx-6 mt-2 mb-4">
                      Course Content
                    </Text>
                  );
                }}
                ListEmptyComponent={DataNotFound}
                estimatedItemSize={100}
                getItemType={(item) => {
                  return item.id;
                }}
                contentContainerClassName="pt-2 pb-2"
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </VStack>
      )}
    </DrawerMenu>
  );
};
export default CourseDetailOverview;

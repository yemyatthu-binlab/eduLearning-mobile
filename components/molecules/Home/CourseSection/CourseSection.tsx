import { useGetInfiniteCourses } from "@/api/queries";
import { ICourse } from "@/api/types/courses";
import { AppLoading, CourseCard, CourseSearchBar } from "@/components/atoms";
import DateSelector from "@/components/atoms/Home/DateSelector/DateSelector";
import { Text } from "@/components/ui/text";
import { GET_INFINITE_COURSES_QUERY_KEY } from "@/constants/queryKeys";
import { DashboardIcon, PresentationSortIcon } from "@/icon/Home/home.icon";
import { useAuthStore } from "@/store/authStore";
import { useQueryClient } from "@tanstack/react-query";
import React, { useCallback } from "react";
import { FlatList, Pressable, View } from "react-native";
import colors from "tailwindcss/colors";

const CourseSection = () => {
  const queryClient = useQueryClient();

  const user = useAuthStore((state) => state.user);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isRefetching,
    refetch,
  } = useGetInfiniteCourses({ userId: user?.id || "" });

  const courses = data?.pages.flatMap((page) => page.data) || [];

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefresh = () => {
    queryClient.setQueryData([GET_INFINITE_COURSES_QUERY_KEY], {
      pages: [],
      pageParams: [],
    });

    refetch();
  };

  const renderItem = useCallback(
    ({ item }: { item: ICourse }) => (
      <CourseCard
        id={item.course.id}
        title={item.course.title}
        imageUrl={item.course.imageUrl as string}
        description={""}
        progress={item.progressPercent}
      />
    ),
    []
  );

  return (
    <View className="mx-4 flex-1">
      <View className="flex-row mt-4">
        <DashboardIcon fill={colors.gray[400]} width={25} height={25} />
        <Text bold size="xl" className="ml-2">
          Your courses
        </Text>
      </View>
      <View className="flex-row items-center justify-center">
        <CourseSearchBar />
        <Pressable className="items-center justify-center mt-3 ml-2 mr-1 active:opacity-80">
          <PresentationSortIcon width={25} height={25} />
        </Pressable>

        <DateSelector />
      </View>

      {isLoading ? (
        <View className="flex-1">
          <AppLoading />
        </View>
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item) => item.course.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2}
          refreshing={isRefetching}
          onRefresh={handleRefresh}
          initialNumToRender={5}
          contentContainerClassName="pb-4"
        />
      )}
    </View>
  );
};

export default CourseSection;

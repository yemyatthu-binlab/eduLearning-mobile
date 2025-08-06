import { useGetInfiniteCourses } from "@/api/queries";
import { ICourse } from "@/api/types/courses";
import { AppLoading, CourseCard, CourseSearchBar } from "@/components/atoms";
import DateSelector from "@/components/atoms/Home/DateSelector/DateSelector";
import { Text } from "@/components/ui/text";
import { GET_INFINITE_COURSES_QUERY_KEY } from "@/constants/queryKeys";
import { DashboardIcon, PresentationSortIcon } from "@/icon/Home/home.icon";
import { useAuthStore } from "@/store/authStore";
import { useQueryClient } from "@tanstack/react-query";
import { Image } from "expo-image";
import React, { useCallback, useMemo, useState } from "react"; // Import useState and useMemo
import { FlatList, Pressable, View } from "react-native";
import colors from "tailwindcss/colors";

const CourseSection = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("recent");

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isRefetching,
    refetch,
  } = useGetInfiniteCourses({ userId: user?.id || "" });

  const displayedCourses = useMemo(() => {
    const baseCourses = data?.pages.flatMap((page) => page.data) || [];

    const filteredCourses = searchTerm
      ? baseCourses.filter((item) =>
          item.course.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : baseCourses;

    return [...filteredCourses].sort((a, b) => {
      switch (sortOption) {
        case "course-alpha":
          return a.course.title.localeCompare(b.course.title);
        case "course-alpha-reverse":
          return b.course.title.localeCompare(a.course.title);
        case "progress":
          return b.progressPercent - a.progressPercent;
        case "date-completed":
          if (a.status === "completed" && b.status !== "completed") return -1;
          if (a.status !== "completed" && b.status === "completed") return 1;
          if (a.status === "completed" && b.status === "completed") {
            return (
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            );
          }
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        case "date-enrolled":
        case "course-start":
        case "date-started":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "recent":
        default:
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
      }
    });
  }, [data, searchTerm, sortOption]);

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefresh = () => {
    setSearchTerm("");
    setSortOption("recent");
    queryClient.invalidateQueries({
      queryKey: [GET_INFINITE_COURSES_QUERY_KEY],
    });
    refetch();
  };

  const renderItem = useCallback(
    ({ item }: { item: ICourse }) => (
      <CourseCard
        id={item.course.id}
        title={item.course.title}
        imageUrl={item.course.imageUrl as string}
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
      <View className="flex-row items-center justify-center pb-2">
        {/* --- 3. Pass state and handlers to children --- */}
        <CourseSearchBar value={searchTerm} onChangeText={setSearchTerm} />
        <Pressable className="items-center justify-center mt-3 ml-2 mr-1 active:opacity-80">
          <PresentationSortIcon width={25} height={25} />
        </Pressable>
        <DateSelector onValueChange={setSortOption} />
      </View>

      {isLoading ? (
        <View className="flex-1">
          <AppLoading />
        </View>
      ) : (
        <FlatList
          data={displayedCourses}
          keyExtractor={(item) => item.course.id}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2}
          refreshing={isRefetching}
          onRefresh={handleRefresh}
          initialNumToRender={5}
          ListEmptyComponent={() => {
            return (
              <View className="items-center mt-20">
                <Image
                  source={require("@/assets/images/ghost_404.gif")}
                  style={{
                    width: 150,
                    height: 150,
                  }}
                />
                <Text className="text-center mt-2 font-poppins-bold">
                  Oops! There is nothing here
                </Text>
              </View>
            );
          }}
          contentContainerClassName="pb-4"
        />
      )}
    </View>
  );
};

export default CourseSection;

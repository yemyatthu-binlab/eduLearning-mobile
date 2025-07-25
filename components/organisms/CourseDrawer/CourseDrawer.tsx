import { useGetInfiniteModules } from "@/api/queries";
import { IModule } from "@/api/types/modules";
import { DataNotFound, ModuleCard } from "@/components/atoms";
import { CourseInDrawerHeader, HeaderBar } from "@/components/molecules";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { GET_INFINITE_MODULES_QUERY_KEY } from "@/constants/queryKeys";
import { GenericModalProps } from "@/types";
import { FlashList } from "@shopify/flash-list";
import { useQueryClient } from "@tanstack/react-query";
import React, { useCallback } from "react";

const CourseDrawer = ({
  isOpen,
  onClose,
  courseId,
}: GenericModalProps & { courseId: string }) => {
  const queryClient = useQueryClient();

  const {
    data,
    isSuccess,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
    refetch,
  } = useGetInfiniteModules({ courseId });

  const modules = data?.pages.flatMap((page) => page.data) || [];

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
      <ModuleCard
        item={item}
        index={index}
        onClose={onClose}
        courseId={courseId as string}
      />
    ),
    []
  );

  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="lg" anchor="left">
      <DrawerBackdrop />
      <DrawerContent className="p-0 bg-slate-50">
        <DrawerHeader className="pt-14 pb-4 px-3 bg-white">
          <HeaderBar hasHomeIcon />
        </DrawerHeader>

        {isSuccess && modules.length > 0 && (
          <CourseInDrawerHeader
            title={modules?.[0]?.course.title}
            imageUrl={modules?.[0]?.course.imageUrl}
          />
        )}

        <DrawerBody
          className="m-0 flex-1 bg-slate-100"
          showsVerticalScrollIndicator={false}
        >
          <FlashList
            data={modules}
            extraData={[]}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.2}
            refreshing={isRefetching}
            onRefresh={handleRefresh}
            ListEmptyComponent={DataNotFound}
            estimatedItemSize={100}
            getItemType={(item) => {
              return item.id;
            }}
            contentContainerClassName="pt-2 pb-10"
            showsVerticalScrollIndicator={false}
          />
        </DrawerBody>
        {/* {isSuccess && modules.length > 0 ? (
          <>
            <CourseInDrawerHeader
              title={modules?.[0]?.course.title}
              imageUrl={modules?.[0]?.course.imageUrl}
            />
            <DrawerBody
              className="m-0 flex-1 bg-slate-100"
              showsVerticalScrollIndicator={false}
            >
              <FlashList
                data={modules}
                extraData={[]}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.2}
                refreshing={isRefetching}
                onRefresh={handleRefresh}
                ListEmptyComponent={DataNotFound}
                estimatedItemSize={100}
                getItemType={(item) => {
                  return item.id;
                }}
                contentContainerClassName="pt-2 pb-10"
                showsVerticalScrollIndicator={false}
              />
            </DrawerBody>
          </>
        ) : (
          <DataNotFound />
        )} */}
      </DrawerContent>
    </Drawer>
  );
};

export default CourseDrawer;

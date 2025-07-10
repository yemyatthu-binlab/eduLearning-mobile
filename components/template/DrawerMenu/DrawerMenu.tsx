import { CourseDrawer } from "@/components/organisms";
import { Icon, MenuIcon } from "@/components/ui/icon";
import useMockAppLoading from "@/hooks/useMockAppLoading";
import React, { PropsWithChildren, useState } from "react";
import { TouchableOpacity } from "react-native";
import SafeScreen from "../SafeScreen/SafeScreen";

type DrawerMenuProps = PropsWithChildren<{
  courseId?: string | string[];
}>;

const DrawerMenu = ({ children, courseId }: DrawerMenuProps) => {
  const [showDrawer, setShowDrawer] = useState(false);
  const isLoading = useMockAppLoading();

  return (
    <SafeScreen>
      <TouchableOpacity
        onPress={() => {
          setShowDrawer(true);
        }}
        className="absolute z-10 top-14 left-6 bg-white border border-slate-300 shadow-2xl p-2 rounded-lg"
      >
        <Icon as={MenuIcon} size="xl" />
      </TouchableOpacity>
      {children}
      {/* {isLoading ? (
        <View className="flex-1">
          <AppLoading />
        </View>
      ) : (
        children
      )} */}
      {showDrawer && (
        <CourseDrawer
          isOpen={showDrawer}
          onClose={() => setShowDrawer(false)}
          courseId={courseId as string}
        />
      )}
    </SafeScreen>
  );
};

export default DrawerMenu;

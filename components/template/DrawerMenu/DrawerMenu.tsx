import { CourseDrawer } from "@/components/organisms";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { useCourseContext } from "@/context/CourseContext";
import useMockAppLoading from "@/hooks/useMockAppLoading";
import React, { PropsWithChildren, useState } from "react";
import { TouchableOpacity } from "react-native";
import SafeScreen from "../SafeScreen/SafeScreen";

type DrawerMenuProps = PropsWithChildren<{
  courseId?: string | string[];
}>;

const DrawerMenu = ({ children, courseId: propCourseId }: DrawerMenuProps) => {
  const [showDrawer, setShowDrawer] = useState(false);
  const isLoading = useMockAppLoading();

  const context = useCourseContext();
  const courseIdFromContext = context?.courseId;
  const effectiveCourseId = (propCourseId || courseIdFromContext) as string;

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
      {showDrawer && (
        <CourseDrawer
          isOpen={showDrawer}
          onClose={() => setShowDrawer(false)}
          courseId={effectiveCourseId}
        />
      )}
    </SafeScreen>
  );
};

export default DrawerMenu;

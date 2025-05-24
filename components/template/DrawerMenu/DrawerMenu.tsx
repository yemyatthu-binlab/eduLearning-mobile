import { AppLoading } from "@/components/atoms";
import { CourseDrawer } from "@/components/organisms";
import { Icon, MenuIcon } from "@/components/ui/icon";
import useMockAppLoading from "@/hooks/useMockAppLoading";
import React, { PropsWithChildren, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import SafeScreen from "../SafeScreen/SafeScreen";

const DrawerMenu = ({ children }: PropsWithChildren) => {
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
      {isLoading ? (
        <View className="flex-1">
          <AppLoading />
        </View>
      ) : (
        children
      )}
      {showDrawer && (
        <CourseDrawer
          isOpen={showDrawer}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </SafeScreen>
  );
};

export default DrawerMenu;

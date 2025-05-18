import { AppLoading } from "@/components/atoms";
import { CourseDrawer } from "@/components/organisms";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { VStack } from "@/components/ui/vstack";
import useMockAppLoading from "@/hooks/useMockAppLoading";
import React, { PropsWithChildren, useState } from "react";
import { TouchableOpacity, View } from "react-native";

const DrawerMenu = ({ children }: PropsWithChildren) => {
  const [showDrawer, setShowDrawer] = useState(false);
  const isLoading = useMockAppLoading();

  return (
    <VStack className="flex-1 bg-white">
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
    </VStack>
  );
};

export default DrawerMenu;

import { CourseDrawer } from "@/components/organisms";
import SafeScreen from "@/components/template/SafeScreen/SafeScreen";
import { Icon, MenuIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import React, { useState } from "react";
import { Image, TouchableOpacity, View } from "react-native";

const BlankScreen = () => {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <SafeScreen>
      <TouchableOpacity
        onPress={() => {
          setShowDrawer(true);
        }}
        className="absolute z-10 top-14 left-6 bg-white shadow-2xl p-2 rounded-lg"
      >
        <Icon as={MenuIcon} size="xl" />
      </TouchableOpacity>
      <View className="flex-1  pt-16">
        <View className="mx-8 mb-6">
          <Text bold size="3xl">
            Blank Screen
          </Text>

          <Text className="pt-3 font-pyidaungsu">
            Day 1 ကို လေ့လာလို့ပြီးဆုံးပါပြီ။ 👏👏👏 လေ့ကျင့်ခန်း ဖြေဆိုရင်း
            မေ့တာတွေ၊ မှားတာတွေ ရှိသေးရင် နောက်တစ်ခေါက်ပြန်လည်လေ့ကျင့်ဖို့
            တိုက်တွန်းပါရစေ။ တဖြည်းဖြည်း သင်ခန်းစာတွေက ခက်လာမှာမို့
            တစ်ရက်ချင်းစီကို သေချာ ပိုင်နိုင်အောင်လေ့ကျင့် ထားဖို့လိုပါမယ်။ 🧑🏻‍💻🧑🏻‍💻
            မနက်ဖြန်မှာ Day 3 ကို ဆက်လက်လေ့လာကြပါမယ်။ 💪💪💪
          </Text>
          <Image
            source={{
              uri: "https://static.coassemble.com/uploads/unit/266018/tile/3965406/873dee1dde8de22d20b6ac84125140779cd4e40c.jpeg",
            }}
            className="w-full h-[400] rounded-xl mt-5"
          />
        </View>
        {showDrawer && (
          <CourseDrawer
            isOpen={showDrawer}
            onClose={() => setShowDrawer(false)}
          />
        )}
      </View>
    </SafeScreen>
  );
};

export default BlankScreen;

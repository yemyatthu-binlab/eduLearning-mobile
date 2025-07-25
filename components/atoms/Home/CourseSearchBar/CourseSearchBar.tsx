import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { SearchIcon } from "@/icon/Home/home.icon";
import React from "react";
import { View } from "react-native";
interface CourseSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

const CourseSearchBar = ({ value, onChangeText }: CourseSearchBarProps) => {
  return (
    <View className="flex-1">
      <Input
        variant="rounded"
        size="xl"
        className="mt-4 p-1 data-[focus=true]:border-slate-300 h-[45] bg-gray-100"
      >
        <InputSlot className="pl-3">
          <InputIcon as={SearchIcon} />
        </InputSlot>
        <InputField
          className="text-md"
          placeholder="Search your courses..."
          value={value}
          onChangeText={onChangeText}
        />
      </Input>
    </View>
  );
};

export default CourseSearchBar;

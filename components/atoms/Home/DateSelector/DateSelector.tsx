import { ChevronDownIcon } from "@/components/ui/icon";
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from "@/components/ui/select";
import { LastSeenIcon } from "@/icon/Home/home.icon";
import React from "react";
import { View } from "react-native";

// Add a prop to notify the parent of changes
interface DateSelectorProps {
  onValueChange: (value: string) => void;
}

const DateSelector = ({ onValueChange }: DateSelectorProps) => {
  return (
    <Select defaultValue="recent" onValueChange={onValueChange}>
      <SelectTrigger className="rounded-2xl h-[45] bg-slate-100 p-2 mt-4 mx-2">
        <SelectIcon
          className="mr-3"
          as={() => {
            return (
              <View className="flex-row items-center gap-1 justify-center">
                <LastSeenIcon width={25} height={25} />
                <ChevronDownIcon width={12} height={12} />
              </View>
            );
          }}
        />
      </SelectTrigger>
      <SelectPortal>
        <SelectBackdrop />
        <SelectContent>
          <SelectDragIndicatorWrapper>
            <SelectDragIndicator />
          </SelectDragIndicatorWrapper>
          <SelectItem label="Course name (A-Z)" value="course-alpha" />
          <SelectItem label="Course name (Z-A)" value="course-alpha-reverse" />
          <SelectItem label="Progress" value="progress" />
          <SelectItem label="Recently Studied" value="recent" />
          <SelectItem label="Date Enrolled" value="date-enrolled" />
          {/* <SelectItem label="Course Start Date" value="course-start" />
          <SelectItem label="Date Started" value="date-started" />
          <SelectItem label="Date Completed" value="date-completed" /> */}
        </SelectContent>
      </SelectPortal>
    </Select>
  );
};

export default DateSelector;

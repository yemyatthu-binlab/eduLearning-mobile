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

const DateSelector = () => {
  return (
    <Select>
      <SelectTrigger className="rounded-2xl h-[45] bg-slate-100 p-2 mt-4 mx-2 ">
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
          <SelectItem label="Course start date" value="course-start" />
          <SelectItem label="Date completed" value="date-completed" />
          <SelectItem label="Date enrolled" value="date-enrolled" />
          <SelectItem label="Date started" value="date-started" />
          <SelectItem label="Progress" value="progress" />
          <SelectItem label="Recentrly View" value="recent" />
        </SelectContent>
      </SelectPortal>
    </Select>
  );
};

export default DateSelector;

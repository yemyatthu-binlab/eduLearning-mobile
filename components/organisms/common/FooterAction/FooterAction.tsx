import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import clsx from "clsx";
import React from "react";

type FooterActionProps = {
  currentIndex: number;
  total: number;
  answer?: string | number | null;
  disabled: boolean;
  handleConfirm: () => void;
  actionText?: string;
};
const FooterAction = ({
  currentIndex,
  total,
  disabled,
  handleConfirm,
  actionText,
}: FooterActionProps) => {
  return (
    <HStack className="bg-slate-50 justify-between items-center py-6 px-6 border-t border-t-slate-100">
      <Text center className="flex-1 text-gray-500">
        {currentIndex + 1} of {total}
      </Text>
      <Text
        size="md"
        bold
        className={clsx("absolute right-6 text-right", {
          "text-gray-400": disabled,
          "text-primary-500": !disabled,
        })}
        disabled={disabled}
        onPress={handleConfirm}
      >
        {actionText || "Confirm"}
      </Text>
    </HStack>
  );
};

export default FooterAction;

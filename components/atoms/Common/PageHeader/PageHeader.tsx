import { Text } from "@/components/ui/text";
import { View, ViewProps } from "react-native";

type Props = {
  title?: string;
  leftCustomComponent?: React.ReactElement;
  rightCustomComponent?: React.ReactElement;
  hideUnderline?: boolean;
  underlineClassName?: string;
} & ViewProps;
const PageHeader = ({
  title,
  leftCustomComponent,
  rightCustomComponent,
  hideUnderline = false,
  underlineClassName,
  ...props
}: Props) => {
  return (
    <>
      <View
        className="flex flex-row justify-center items-center mx-5 my-6"
        {...props}
      >
        {leftCustomComponent && (
          <View className="rounded-full">{leftCustomComponent}</View>
        )}
        <View className="flex-1 items-center justify-center -ml-3">
          <Text size={"lg"} className="text-center" bold>
            {title}
          </Text>
        </View>
        {rightCustomComponent && (
          <View className="z-10">{rightCustomComponent}</View>
        )}
        <View />
      </View>
      {/* {!hideUnderline && (
        <Underline className={`mb-3 ${underlineClassName || ""}`} />
      )} */}
    </>
  );
};

export default PageHeader;

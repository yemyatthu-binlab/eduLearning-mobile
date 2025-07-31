import React from "react";

import type { VariantProps } from "@gluestack-ui/nativewind-utils";
import { Platform, Text as RNText } from "react-native";
import { textStyle } from "./styles";

type ITextProps = React.ComponentProps<typeof RNText> &
  VariantProps<typeof textStyle>;

const Text = React.forwardRef<React.ComponentRef<typeof RNText>, ITextProps>(
  function Text(
    {
      className,
      isTruncated,
      bold,
      semibold,
      medium,
      underline,
      strikeThrough,
      size = "md",
      sub,
      italic,
      highlight,
      center,
      ...props
    },
    ref
  ) {
    const lineHeight = size === "3xl" && Platform.OS == "ios" ? 35 : 28;

    return (
      <RNText
        className={textStyle({
          isTruncated,
          bold,
          semibold,
          medium,
          underline,
          strikeThrough,
          size,
          sub,
          italic,
          highlight,
          center,
          class: className,
        })}
        style={{ lineHeight }}
        {...props}
        ref={ref}
      />
    );
  }
);

Text.displayName = "Text";

export { Text };

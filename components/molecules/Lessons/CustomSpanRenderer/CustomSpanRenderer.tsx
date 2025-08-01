import React from "react";
import { CustomRendererProps, TNode } from "react-native-render-html";
import { extractedProps } from "react-native-svg";

const CustomSpanRenderer = ({
  TDefaultRenderer,
  colGroupWidth,
  ...props
}: CustomRendererProps<TNode> & extractedProps) => {
  const { tnode, style, ...rest } = props;
  let inlineColor: string | null = null;
  const styleString = tnode.attributes.style;

  if (styleString) {
    const colorMatch = styleString.match(/color:\s*([^;]*)/);
    if (colorMatch && colorMatch[1]) {
      inlineColor = colorMatch[1].trim();
    }
  }
  const newStyle = [style, inlineColor ? { color: inlineColor } : {}];

  return <TDefaultRenderer tnode={tnode} style={newStyle} {...rest} />;
};

export default CustomSpanRenderer;

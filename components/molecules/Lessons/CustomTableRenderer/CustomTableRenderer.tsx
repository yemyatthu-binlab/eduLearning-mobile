import React from "react";
import { ScrollView, StyleSheet, View, ViewStyle } from "react-native";
import { CustomRendererProps, TNode } from "react-native-render-html";

interface ExtraTRProps {
  rowIndex: number;
  isLastRow: boolean;
  columnWidths: (number | undefined)[];
}

interface ExtraTDProps {
  colGroupWidth?: number;
}

const parseWidth = (style: string | undefined): number | undefined => {
  if (!style) return undefined;
  const match = style.match(/width:\s*(\d+)/);
  return match?.[1] ? parseInt(match[1], 10) : undefined;
};

const TD = ({
  tnode,
  TDefaultRenderer,
  colGroupWidth,
  ...props
}: CustomRendererProps<TNode> & ExtraTDProps) => {
  const tdWidthAttr = tnode.attributes.colwidth;
  const individualCellWidth = tdWidthAttr
    ? parseInt(tdWidthAttr, 10)
    : undefined;

  const finalWidth = individualCellWidth || colGroupWidth;

  const cellStyle: ViewStyle = {
    ...styles.cell,
    width: finalWidth ? finalWidth : undefined,
    flex: finalWidth ? 0 : 1,
  };

  return (
    <View style={cellStyle}>
      <TDefaultRenderer tnode={tnode} {...props} />
    </View>
  );
};

const TR = ({
  tnode,
  rowIndex,
  isLastRow,
  columnWidths,
  ...props
}: CustomRendererProps<TNode> & ExtraTRProps) => {
  const rowStyles = [
    styles.tableRow,
    rowIndex % 2 !== 0 ? styles.rowStriped : null,
    isLastRow ? styles.lastRow : null,
  ];

  return (
    <View style={rowStyles}>
      {tnode.children
        .filter((c) => c.tagName === "td" || c.tagName === "th")
        .map((childTnode, index) => (
          <TD
            key={index}
            tnode={childTnode}
            {...props}
            colGroupWidth={columnWidths?.[index]}
          />
        ))}
    </View>
  );
};

const CustomTableRenderer = ({
  tnode,
  ...props
}: CustomRendererProps<TNode>) => {
  const colgroupNode = tnode.children.find((c) => c.tagName === "colgroup");
  const columnWidths =
    colgroupNode?.children.map((col) => parseWidth(col.attributes.style)) || [];

  const tableBody = tnode.children.find((c) => c.tagName === "tbody") || tnode;
  const rows = tableBody.children.filter((c) => c.tagName === "tr");

  if (rows.length === 0) {
    return null;
  }

  return (
    <View style={styles.tableContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {rows.map((rowTnode, index) => (
            <TR
              key={index}
              tnode={rowTnode}
              {...props}
              rowIndex={index}
              isLastRow={index === rows.length - 1}
              columnWidths={columnWidths}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  tableContainer: {
    marginVertical: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    alignItems: "stretch",
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowStriped: {
    backgroundColor: "#F9FAFB",
  },
  cell: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    justifyContent: "flex-start",
  },
});

export default CustomTableRenderer;

import type { BoxProps, TextProps } from "ink";

export type ThemeStyles = {
  container: () => BoxProps;
  option: (props: { isFocused: boolean; isSelected: boolean }) => BoxProps;
  selectedIndicator: () => TextProps;
  focusIndicator: () => TextProps;
  label: (props: { isFocused: boolean; isSelected: boolean }) => TextProps;
  highlightedText: () => TextProps;
};

const theme: ThemeStyles = {
  container: (): BoxProps => ({
    flexDirection: "column",
  }),
  option: ({ isFocused }): BoxProps => ({
    gap: 1,
    paddingLeft: isFocused ? 0 : 2,
  }),
  selectedIndicator: (): TextProps => ({
    color: "green",
  }),
  focusIndicator: (): TextProps => ({
    color: "blue",
  }),
  label({ isFocused, isSelected }): TextProps {
    let color: string | undefined;
    if (isSelected) {
      color = "green";
    }
    if (isFocused) {
      color = "blue";
    }
    return { color };
  },
  highlightedText: (): TextProps => ({
    bold: true,
  }),
};

export default theme;

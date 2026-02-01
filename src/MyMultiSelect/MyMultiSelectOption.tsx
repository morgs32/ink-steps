import { type ReactNode } from "react";
import { Box, Text } from "ink";
import figures from "figures";

import theme from "./theme.js";

export type MyMultiSelectOptionProps = {
  readonly isFocused: boolean;
  readonly isSelected: boolean;
  readonly children: ReactNode;
};

export function MyMultiSelectOption({ isFocused, isSelected, children }: MyMultiSelectOptionProps) {
  return (
    <Box {...theme.option({ isFocused, isSelected })}>
      {isFocused && <Text {...theme.focusIndicator()}>{figures.pointer}</Text>}
      <Text {...theme.label({ isFocused, isSelected })}>{children}</Text>
      {isSelected && <Text {...theme.selectedIndicator()}>{figures.tick}</Text>}
    </Box>
  );
}

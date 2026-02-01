import { type ReactNode } from "react";
import { Box, Text } from "ink";
import { MyMultiSelectOption } from "./MyMultiSelectOption.js";
import { useMyMultiSelectState } from "./useMyMultiSelectState.js";
import { useMyMultiSelect } from "./useMyMultiSelect.js";
import theme from "./theme.js";
import type { Option } from "./types.js";

export type MyMultiSelectStateChange =
  import("./useMyMultiSelectState.js").MyMultiSelectStateChange;

export type MyMultiSelectProps = {
  readonly isDisabled?: boolean;
  readonly visibleOptionCount?: number;
  readonly highlightText?: string;
  readonly options: Option[];
  readonly defaultValue?: string[];
  readonly onChange?: (value: string[]) => void;
  readonly onStateChange?: (state: MyMultiSelectStateChange) => void;
  readonly onSubmit?: (value: string[]) => void;
};

export function MyMultiSelect({
  isDisabled = false,
  visibleOptionCount = 5,
  highlightText,
  options,
  defaultValue,
  onChange,
  onStateChange,
  onSubmit,
}: MyMultiSelectProps) {
  const state = useMyMultiSelectState({
    visibleOptionCount,
    options,
    defaultValue,
    onChange,
    onStateChange,
    onSubmit,
  });

  useMyMultiSelect({ isDisabled, state });

  return (
    <Box {...theme.container()}>
      {state.visibleOptions.map((option) => {
        let label: ReactNode = option.label;
        if (highlightText && option.label.includes(highlightText)) {
          const index = option.label.indexOf(highlightText);
          label = (
            <>
              {option.label.slice(0, index)}
              <Text {...theme.highlightedText()}>{highlightText}</Text>
              {option.label.slice(index + highlightText.length)}
            </>
          );
        }
        return (
          <MyMultiSelectOption
            key={option.value}
            isFocused={state.focusedValue === option.value}
            isSelected={state.value.includes(option.value)}
          >
            {label}
          </MyMultiSelectOption>
        );
      })}
    </Box>
  );
}

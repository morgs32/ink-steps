import { useInput } from "ink";
import type { MyMultiSelectState } from "./useMyMultiSelectState.js";

export type UseMyMultiSelectProps = {
  isDisabled?: boolean;
  state: MyMultiSelectState;
};

export const useMyMultiSelect = ({ isDisabled = false, state }: UseMyMultiSelectProps) => {
  useInput(
    (input, key) => {
      if (key.downArrow) {
        state.focusNextOption();
      }
      if (key.upArrow) {
        state.focusPreviousOption();
      }
      if (input === " ") {
        state.toggleFocusedOption();
      }
      if (key.return) {
        state.submit();
      }
    },
    { isActive: !isDisabled },
  );
};

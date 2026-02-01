import { isDeepStrictEqual } from "node:util";
import { useReducer, type Reducer, useCallback, useMemo, useState, useEffect } from "react";
import OptionMap from "./option-map.js";
import type { Option } from "./types.js";

type State = {
  optionMap: OptionMap;
  visibleOptionCount: number;
  focusedValue: string | undefined;
  visibleFromIndex: number;
  visibleToIndex: number;
  previousValue: string[];
  value: string[];
};

type Action =
  | { type: "focus-next-option" }
  | { type: "focus-previous-option" }
  | { type: "toggle-focused-option" }
  | { type: "reset"; state: State };

const reducer: Reducer<State, Action> = (state, action) => {
  switch (action.type) {
    case "focus-next-option": {
      if (!state.focusedValue) {
        return state;
      }
      const item = state.optionMap.get(state.focusedValue);
      if (!item) {
        return state;
      }
      const next = item.next;
      if (!next) {
        return state;
      }
      const needsToScroll = next.index >= state.visibleToIndex;
      if (!needsToScroll) {
        return {
          ...state,
          focusedValue: next.value,
        };
      }
      const nextVisibleToIndex = Math.min(state.optionMap.size, state.visibleToIndex + 1);
      const nextVisibleFromIndex = nextVisibleToIndex - state.visibleOptionCount;
      return {
        ...state,
        focusedValue: next.value,
        visibleFromIndex: nextVisibleFromIndex,
        visibleToIndex: nextVisibleToIndex,
      };
    }
    case "focus-previous-option": {
      if (!state.focusedValue) {
        return state;
      }
      const item = state.optionMap.get(state.focusedValue);
      if (!item) {
        return state;
      }
      const previous = item.previous;
      if (!previous) {
        return state;
      }
      const needsToScroll = previous.index <= state.visibleFromIndex;
      if (!needsToScroll) {
        return {
          ...state,
          focusedValue: previous.value,
        };
      }
      const nextVisibleFromIndex = Math.max(0, state.visibleFromIndex - 1);
      const nextVisibleToIndex = nextVisibleFromIndex + state.visibleOptionCount;
      return {
        ...state,
        focusedValue: previous.value,
        visibleFromIndex: nextVisibleFromIndex,
        visibleToIndex: nextVisibleToIndex,
      };
    }
    case "toggle-focused-option": {
      if (!state.focusedValue) {
        return state;
      }
      if (state.value.includes(state.focusedValue)) {
        const newValue = new Set(state.value);
        newValue.delete(state.focusedValue);
        return {
          ...state,
          previousValue: state.value,
          value: [...newValue],
        };
      }
      return {
        ...state,
        previousValue: state.value,
        value: [...state.value, state.focusedValue],
      };
    }
    case "reset": {
      return action.state;
    }
  }
};

export type MyMultiSelectStateChange = {
  readonly focusedValue: string | undefined;
  readonly value: string[];
};

export type UseMyMultiSelectStateProps = {
  visibleOptionCount?: number;
  options: Option[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  onStateChange?: (state: MyMultiSelectStateChange) => void;
  onSubmit?: (value: string[]) => void;
};

export type MyMultiSelectState = Pick<
  State,
  "focusedValue" | "visibleFromIndex" | "visibleToIndex" | "value"
> & {
  visibleOptions: Array<Option & { index: number }>;
  focusNextOption: () => void;
  focusPreviousOption: () => void;
  toggleFocusedOption: () => void;
  submit: () => void;
};

const createDefaultState = ({
  visibleOptionCount: customVisibleOptionCount,
  defaultValue,
  options,
}: Pick<UseMyMultiSelectStateProps, "visibleOptionCount" | "defaultValue" | "options">) => {
  const visibleOptionCount =
    typeof customVisibleOptionCount === "number"
      ? Math.min(customVisibleOptionCount, options.length)
      : options.length;
  const optionMap = new OptionMap(options);
  const value = defaultValue ?? [];
  return {
    optionMap,
    visibleOptionCount,
    focusedValue: optionMap.first?.value,
    visibleFromIndex: 0,
    visibleToIndex: visibleOptionCount,
    previousValue: value,
    value,
  };
};

export const useMyMultiSelectState = ({
  visibleOptionCount = 5,
  options,
  defaultValue,
  onChange,
  onStateChange,
  onSubmit,
}: UseMyMultiSelectStateProps) => {
  const [state, dispatch] = useReducer(
    reducer,
    { visibleOptionCount, defaultValue, options },
    createDefaultState,
  );
  const [lastOptions, setLastOptions] = useState(options);

  if (options !== lastOptions && !isDeepStrictEqual(options, lastOptions)) {
    dispatch({
      type: "reset",
      state: createDefaultState({ visibleOptionCount, defaultValue, options }),
    });
    setLastOptions(options);
  }

  const focusNextOption = useCallback(() => {
    dispatch({ type: "focus-next-option" });
  }, []);

  const focusPreviousOption = useCallback(() => {
    dispatch({ type: "focus-previous-option" });
  }, []);

  const toggleFocusedOption = useCallback(() => {
    dispatch({ type: "toggle-focused-option" });
  }, []);

  const submit = useCallback(() => {
    onSubmit?.(state.value);
  }, [state.value, onSubmit]);

  const visibleOptions = useMemo(
    () =>
      options
        .map((option, index) => ({ ...option, index }))
        .slice(state.visibleFromIndex, state.visibleToIndex),
    [options, state.visibleFromIndex, state.visibleToIndex],
  );

  useEffect(() => {
    if (!isDeepStrictEqual(state.previousValue, state.value)) {
      onChange?.(state.value);
    }
  }, [state.previousValue, state.value, options, onChange]);

  useEffect(() => {
    onStateChange?.({
      focusedValue: state.focusedValue,
      value: state.value,
    });
  }, [state.focusedValue, state.value, onStateChange]);

  return {
    focusedValue: state.focusedValue,
    visibleFromIndex: state.visibleFromIndex,
    visibleToIndex: state.visibleToIndex,
    value: state.value,
    visibleOptions,
    focusNextOption,
    focusPreviousOption,
    toggleFocusedOption,
    submit,
  };
};

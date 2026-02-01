import type { ReactNode } from 'react';
import { createContext, useCallback, useContext, useState } from 'react';

import { Box, Text } from 'ink';

export type IPromptStepContext = 'inputting' | 'submitted'

export const PromptStepContext = createContext<IPromptStepContext | null>(null);
PromptStepContext.displayName = 'PromptStepContext';

export function usePromptStepContext(): IPromptStepContext {
	const context = useContext(PromptStepContext);

	if (!context) {
		throw new Error('PromptStep components must be used within <PromptStep>.');
	}

	return context;
}

type IProps = {
	children: (bag: { submit: () => void }) => ReactNode;
};

export function PromptStep(props: IProps) {
	const { children } = props;
	const [status, setStatus] = useState<IPromptStepContext>('inputting');

	const submit = useCallback(() => {
		setStatus('submitted');
	}, []);

	return (
		<PromptStepContext.Provider value={status}>
			<Box flexDirection="column">
				<Text dimColor>│</Text>
				{children({
					submit,
				})}
			</Box>
		</PromptStepContext.Provider>
	);
}


import type { ReactNode } from 'react';

import { Box, Text } from 'ink';

import { usePromptStepContext } from './PromptStep.js';

type PromptStepSuccessProps = {
	children: ReactNode;
};

export function PromptStepSuccess({ children }: PromptStepSuccessProps) {
	const status = usePromptStepContext();

	if (status !== 'submitted') {
		return null;
	}

	return (
		<Box>
			<Text color="green">◆</Text>
			<Box marginLeft={1}>{children}</Box>
		</Box>
	);
}

PromptStepSuccess.displayName = 'PromptStepSuccess';

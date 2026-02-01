import type { ReactNode } from 'react';

import { Box, Text } from 'ink';

import { usePromptStepContext } from './PromptStep.js';

type PromptStepPromptProps = {
	children: ReactNode;
};

export function PromptStepPrompt({ children }: PromptStepPromptProps) {
	const status = usePromptStepContext();

	if (status !== 'inputting') {
		return null;
	}

	return (
		<Box>
			<Text color="yellow">◆</Text>
			<Box marginLeft={1}>{children}</Box>
		</Box>
	);
}

PromptStepPrompt.displayName = 'PromptStepPrompt';

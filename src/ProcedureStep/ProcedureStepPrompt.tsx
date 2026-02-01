import type { ReactNode } from 'react';

import { Box, Text } from 'ink';

import { useProcedureStepContext } from './ProcedureStepContext.js';

type ProcedureStepPromptProps = {
	children: ReactNode;
};

export function ProcedureStepPrompt({ children }: ProcedureStepPromptProps) {
	const status = useProcedureStepContext();

	if (status !== 'prompt') {
		return null;
	}

	return (
		<Box>
			<Text color="yellow">◆</Text>
			<Box marginLeft={1}>{children}</Box>
		</Box>
	);
}

ProcedureStepPrompt.displayName = 'ProcedureStepPrompt';

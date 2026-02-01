import type { ReactNode } from 'react';

import { Box, Text } from 'ink';

import type { ProcedureStepStatus } from './ProcedureStepContext.js';
import { ProcedureStepContext } from './ProcedureStepContext.js';

type ProcedureStepProps = {
	children: ReactNode;
	status: ProcedureStepStatus;
};

export function ProcedureStep(props: ProcedureStepProps) {
	const { children, status } = props;

	return (
		<ProcedureStepContext.Provider value={status}>
			<Box flexDirection="column">
				<Text dimColor>│</Text>
				{children}
			</Box>
		</ProcedureStepContext.Provider>
	);
}

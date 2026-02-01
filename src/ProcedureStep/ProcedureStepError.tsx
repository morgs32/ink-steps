import type { IAnyError } from '@zerospin/error';
import { Box, Text } from 'ink';

import { useProcedureStepContext } from './ProcedureStepContext.js';

type ProcedureStepErrorProps = {
	error?: IAnyError | null;
};

export function ProcedureStepError({ error }: ProcedureStepErrorProps) {
	const status = useProcedureStepContext();

	if (status !== 'error' || !error) {
		return null;
	}

	const message = error.code
		? `${error.code}: ${error.message}`
		: error.message;

	return (
		<Box>
			<Text color="red">✘</Text>
			<Box marginLeft={1}>
				<Text color="red">{message}</Text>
			</Box>
		</Box>
	);
}

ProcedureStepError.displayName = 'ProcedureStepError';

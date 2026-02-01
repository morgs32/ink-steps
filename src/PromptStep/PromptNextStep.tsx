import type { ReactNode } from 'react';

import { usePromptStepContext } from './PromptStep.js';

type NextPromptStepProps = {
	children: ReactNode;
};

export function PromptNextStep({ children }: NextPromptStepProps) {
	const status = usePromptStepContext();

	if (status !== 'submitted') {
		return null;
	}

	return <>{children}</>;
}

PromptNextStep.displayName = 'NextPromptStep';

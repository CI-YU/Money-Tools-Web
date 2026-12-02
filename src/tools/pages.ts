/** Maps tool id → its page component. Add one line per new tool. */
import CompoundInterest from './compound-interest/Page.astro';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const TOOL_PAGES: Record<string, any> = {
	'compound-interest': CompoundInterest,
};

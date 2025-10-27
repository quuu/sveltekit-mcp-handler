import type { RequestHandler } from '@sveltejs/kit';
import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';

// Create the MCP handler with example tools
const mcpHandler = createMcpHandler(
	(server) => {
		// Register a simple tool - roll a dice
		server.tool(
			'roll_dice',
			'Rolls an N-sided die',
			{
				sides: z.number().int().min(2).describe('Number of sides on the die')
			},
			async ({ sides }) => {
				const value = 1 + Math.floor(Math.random() * sides);
				return {
					content: [{ type: 'text', text: `🎲 You rolled a ${value}!` }]
				};
			}
		);

		// Register another example tool - echo a message
		server.tool(
			'echo',
			'Echo back a message',
			{
				message: z.string().describe('The message to echo')
			},
			async ({ message }) => {
				return {
					content: [{ type: 'text', text: `Echo: ${message}` }]
				};
			}
		);
	},
	{
		// Server options
		capabilities: {
			tools: {}
		}
	},
	{
		// This is / because `mcp` is automatically mounted at /mcp in `mcp-handler` 
		// to be compliant with the MCP StreamableHTTP specification.
		basePath: '/',
		verboseLogs: true,
		maxDuration: 60
	}
);

// SvelteKit request handlers that delegate to the MCP handler
export const GET: RequestHandler = async ({ request }) => {
	return await mcpHandler(request);
};

export const POST: RequestHandler = async ({ request }) => {
	return await mcpHandler(request);
};

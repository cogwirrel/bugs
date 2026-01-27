import { tool } from '@strands-agents/sdk';
import { z } from 'zod';

const add = tool({
  name: 'Add',
  description: 'Add two numbers',
  inputSchema: z.object({
    a: z.number(),
    b: z.number(),
  }),
  callback: ({ a, b }) => a + b,
});

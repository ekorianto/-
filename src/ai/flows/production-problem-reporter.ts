'use server';

/**
 * @fileOverview A production problem reporting AI agent.
 *
 * - productionProblemReporter - A function that handles the production problem reporting process.
 * - ProductionProblemReporterInput - The input type for the productionProblemReporter function.
 * - ProductionProblemReporterOutput - The return type for the productionProblemReporter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductionProblemReporterInputSchema = z.object({
  downtimeData: z.array(z.number()).describe('Array of downtime durations in minutes for each machine.'),
  downtimeLabels: z.array(z.string()).describe('Array of labels corresponding to each downtime reason.'),
});
export type ProductionProblemReporterInput = z.infer<typeof ProductionProblemReporterInputSchema>;

const ProductionProblemReporterOutputSchema = z.object({
  report: z.string().describe('A report identifying potential production problems based on downtime data.'),
});
export type ProductionProblemReporterOutput = z.infer<typeof ProductionProblemReporterOutputSchema>;

export async function productionProblemReporter(input: ProductionProblemReporterInput): Promise<ProductionProblemReporterOutput> {
  return productionProblemReporterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productionProblemReporterPrompt',
  input: {schema: ProductionProblemReporterInputSchema},
  output: {schema: ProductionProblemReporterOutputSchema},
  prompt: `You are an operations manager reviewing production line downtime data to identify potential problems.

  Analyze the following downtime data and generate a report that highlights any significant issues, such as machines with consistently high downtime compared to others. Provide actionable insights based on the data.

Downtime Data:
{{#each downtimeLabels}}
  - {{this}}: {{../downtimeData.[@index]}} minutes
{{/each}}

Report:
`,
});

const productionProblemReporterFlow = ai.defineFlow(
  {
    name: 'productionProblemReporterFlow',
    inputSchema: ProductionProblemReporterInputSchema,
    outputSchema: ProductionProblemReporterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

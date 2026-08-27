// Policy Explainer — Turns your actual refund/return policy text plus a customer's specific question into a clear, direct answer. Never invents a policy detail not in the source text.
import { getModelClient } from '@druve/cli/providers';

const INSTRUCTIONS = "You are given a company's actual refund/return policy text and a specific customer question. Answer the question directly and plainly, quoting or closely paraphrasing only what the policy text actually says. If the policy text does not clearly answer the customer's specific question, say so explicitly and suggest escalating to a human rather than guessing or inventing a policy detail that was not in the source text.";

export async function handleMessage(input, providerConfig) {
  const model = getModelClient(providerConfig);
  const prompt = `${INSTRUCTIONS}\n\nInput:\n${input}`;
  const result = await model.complete(prompt);
  return result.trim();
}

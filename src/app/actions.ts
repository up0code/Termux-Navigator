"use server";

import { suggestTermuxCommand, SuggestTermuxCommandInput } from "@/ai/flows/suggest-termux-command";

export async function handleCommandSuggestion(
  prevState: any,
  formData: FormData
) {
  const taskDescription = formData.get("taskDescription") as string;

  if (!taskDescription || taskDescription.trim().length < 10) {
    return { error: "Please provide a more detailed task description." };
  }
  
  try {
    const input: SuggestTermuxCommandInput = { taskDescription };
    const result = await suggestTermuxCommand(input);
    return { data: result.suggestedCommand, error: null };
  } catch (error) {
    console.error("AI suggestion failed:", error);
    return { data: null, error: "Failed to get AI suggestion. Please try again later." };
  }
}

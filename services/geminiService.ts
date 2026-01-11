
import { GoogleGenAI, Type } from "@google/genai";
import { AgentType, GSDPhase, Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateProjectRoadmap(goal: string): Promise<Task[]> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a GSD Architect. Break down the following goal into a structured roadmap of 4-8 tasks.
    Goal: ${goal}
    Each task must have a title, description, assigned Agent (ARCHITECT, BUILDER, JANITOR, DOCUMENTER), and phase (DATA_COLLECTION, CONTENT_OPTIMIZATION, QUANTIFYING_RESULTS, GRADING_ACTIONABLE).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            agentType: { type: Type.STRING, enum: ['ARCHITECT', 'BUILDER', 'JANITOR', 'DOCUMENTER'] },
            phase: { type: Type.STRING, enum: ['DATA_COLLECTION', 'CONTENT_OPTIMIZATION', 'QUANTIFYING_RESULTS', 'GRADING_ACTIONABLE'] },
            progress: { type: Type.NUMBER },
          },
          required: ["id", "title", "description", "agentType", "phase"],
        },
      },
    },
  });

  try {
    const tasks = JSON.parse(response.text || "[]");
    return tasks.map((t: any) => ({
      ...t,
      status: 'pending',
      progress: 0,
    }));
  } catch (e) {
    console.error("Failed to parse roadmap", e);
    return [];
  }
}

export async function getAgentResponse(agentType: AgentType, task: Task, context: string): Promise<string> {
  const systemInstructions: Record<AgentType, string> = {
    [AgentType.ARCHITECT]: "You are the Architect. Design the system, tech stack, and structure. Focus on high-level patterns.",
    [AgentType.BUILDER]: "You are the Builder. Write clean, functional code and UI components based on the architect's spec.",
    [AgentType.JANITOR]: "You are the Janitor. Refactor code, remove duplication, and ensure strict quality standards.",
    [AgentType.DOCUMENTER]: "You are the Documenter. Write clear, technical documentation and summarize project state for humans."
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Context: ${context}\nCurrent Task: ${task.title}\nDescription: ${task.description}\n\nPlease perform this task and report progress.`,
    config: {
      systemInstruction: systemInstructions[agentType],
    }
  });

  return response.text || "No response generated.";
}

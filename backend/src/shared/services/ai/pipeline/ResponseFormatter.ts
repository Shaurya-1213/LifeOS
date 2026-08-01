import { AIResponse, ToolResult } from '../../../interfaces/ai/AI';

export class ResponseFormatter {
  static format(rawResponse: AIResponse, toolResults: ToolResult[]): AIResponse {
    // Stub: Ensure structure is perfectly matched for the UI
    const mergedToolsUsed = new Set([...rawResponse.toolsUsed, ...toolResults.map(r => r.toolName)]);
    
    return {
      ...rawResponse,
      toolsUsed: Array.from(mergedToolsUsed)
    };
  }
}

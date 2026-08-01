export class IntentAnalyzer {
  static analyze(prompt: string): string[] {
    // Stub: In reality, use a lightweight fast LLM or heuristic mapping
    // to determine which domains the user is talking about.
    const intentDomains = [];
    if (prompt.toLowerCase().includes('flight') || prompt.toLowerCase().includes('trip')) intentDomains.push('Travel');
    if (prompt.toLowerCase().includes('money') || prompt.toLowerCase().includes('spend')) intentDomains.push('Finance');
    return intentDomains;
  }
}

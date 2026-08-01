export interface PromptTemplate {
  id: string;
  template: string;
  systemInstruction: string;
  version: string;
}

export class PromptTemplateRegistry {
  private static instance: PromptTemplateRegistry;
  private templates: Map<string, PromptTemplate> = new Map();

  private constructor() {}

  public static getInstance(): PromptTemplateRegistry {
    if (!PromptTemplateRegistry.instance) {
      PromptTemplateRegistry.instance = new PromptTemplateRegistry();
    }
    return PromptTemplateRegistry.instance;
  }

  public register(template: PromptTemplate): void {
    this.templates.set(template.id, template);
  }

  public getTemplate(id: string): PromptTemplate | undefined {
    return this.templates.get(id);
  }
}

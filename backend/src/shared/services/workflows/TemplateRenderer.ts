import { SafeConditionEvaluator } from './SafeConditionEvaluator';

export class TemplateRenderer {
  private static readonly BLACKLISTED_KEYS = new Set([
    'password',
    'passhash',
    'hash',
    'secret',
    'token',
    'jwt',
    'refreshtoken',
    'accesstoken',
    'apikey',
    'rawquery',
    '__v',
    'mongoquery'
  ]);

  /**
   * Renders a template string by replacing `{{path.to.variable}}` placeholders with values from context.
   */
  public static render(template: string | any, context: Record<string, any>): any {
    if (typeof template !== 'string') {
      if (Array.isArray(template)) {
        return template.map(item => TemplateRenderer.render(item, context));
      }
      if (template !== null && typeof template === 'object') {
        const renderedObj: Record<string, any> = {};
        for (const [key, value] of Object.entries(template)) {
          renderedObj[key] = TemplateRenderer.render(value, context);
        }
        return renderedObj;
      }
      return template;
    }

    return template.replace(/\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g, (match, path) => {
      const lowerPath = path.toLowerCase();
      // Check blacklist
      for (const blacklisted of TemplateRenderer.BLACKLISTED_KEYS) {
        if (lowerPath.includes(blacklisted)) {
          return '[REDACTED]';
        }
      }

      // Check context with fallback to common root objects
      let val = SafeConditionEvaluator.getNestedValue(context, path);
      if (val === undefined && context.entity) {
        val = SafeConditionEvaluator.getNestedValue(context.entity, path);
      }
      if (val === undefined && context.variables) {
        val = SafeConditionEvaluator.getNestedValue(context.variables, path);
      }
      if (val === undefined && context.triggerPayload) {
        val = SafeConditionEvaluator.getNestedValue(context.triggerPayload, path);
      }

      if (val === undefined || val === null) {
        return '';
      }
      if (val instanceof Date) {
        return val.toLocaleDateString();
      }
      if (typeof val === 'object') {
        return JSON.stringify(val);
      }
      return String(val);
    });
  }
}

import { ConditionRule, ConditionGroup, ConditionOperator } from '../../interfaces/workflow/Workflow';

export class SafeConditionEvaluator {
  /**
   * Safely resolves a nested dot-notation path in a runtime context object.
   */
  public static getNestedValue(obj: any, path: string): any {
    if (!obj || !path) return undefined;
    const parts = path.split('.');
    let current = obj;
    for (const part of parts) {
      if (current === null || current === undefined) return undefined;
      // Disallow dangerous prototype keys
      if (part === '__proto__' || part === 'prototype' || part === 'constructor') {
        return undefined;
      }
      current = current[part];
    }
    return current;
  }

  /**
   * Evaluates a single condition rule or a compound condition group.
   */
  public static evaluate(
    condition: ConditionRule | ConditionGroup | ConditionRule[] | undefined | null,
    context: Record<string, any>
  ): boolean {
    if (!condition) return true; // No conditions means unconditionally true

    // Array of rules defaults to AND
    if (Array.isArray(condition)) {
      if (condition.length === 0) return true;
      return condition.every(rule => SafeConditionEvaluator.evaluate(rule, context));
    }

    // Compound Condition Group
    if ('rules' in condition && Array.isArray((condition as ConditionGroup).rules)) {
      const group = condition as ConditionGroup;
      const logicalOp = group.logicalOperator || 'AND';

      if (logicalOp === 'OR') {
        return group.rules.some(r => SafeConditionEvaluator.evaluate(r, context));
      } else if (logicalOp === 'NOT') {
        return !group.rules.some(r => SafeConditionEvaluator.evaluate(r, context));
      } else {
        // Default AND
        return group.rules.every(r => SafeConditionEvaluator.evaluate(r, context));
      }
    }

    // Single Condition Rule
    const rule = condition as ConditionRule;
    if (!rule.field) return true;

    const actual = SafeConditionEvaluator.getNestedValue(context, rule.field);
    const expected = rule.value;

    return SafeConditionEvaluator.compare(actual, rule.operator, expected);
  }

  /**
   * Evaluates an operator comparison safely without eval/Mongo query execution.
   */
  private static compare(actual: any, operator: ConditionOperator | string, expected: any): boolean {
    switch (operator) {
      case 'equals':
      case 'eq':
      case '==':
        return actual === expected;

      case 'notEquals':
      case 'neq':
      case '!=':
        return actual !== expected;

      case 'greaterThan':
      case 'gt':
      case '>':
        if (typeof actual === 'number' && typeof expected === 'number') return actual > expected;
        if (actual instanceof Date && expected instanceof Date) return actual.getTime() > expected.getTime();
        if (typeof actual === 'string' && typeof expected === 'string') return actual > expected;
        return false;

      case 'greaterThanOrEqual':
      case 'gte':
      case '>=':
        if (typeof actual === 'number' && typeof expected === 'number') return actual >= expected;
        if (actual instanceof Date && expected instanceof Date) return actual.getTime() >= expected.getTime();
        if (typeof actual === 'string' && typeof expected === 'string') return actual >= expected;
        return false;

      case 'lessThan':
      case 'lt':
      case '<':
        if (typeof actual === 'number' && typeof expected === 'number') return actual < expected;
        if (actual instanceof Date && expected instanceof Date) return actual.getTime() < expected.getTime();
        if (typeof actual === 'string' && typeof expected === 'string') return actual < expected;
        return false;

      case 'lessThanOrEqual':
      case 'lte':
      case '<=':
        if (typeof actual === 'number' && typeof expected === 'number') return actual <= expected;
        if (actual instanceof Date && expected instanceof Date) return actual.getTime() <= expected.getTime();
        if (typeof actual === 'string' && typeof expected === 'string') return actual <= expected;
        return false;

      case 'contains':
        if (typeof actual === 'string') {
          return actual.toLowerCase().includes(String(expected).toLowerCase());
        }
        if (Array.isArray(actual)) {
          return actual.includes(expected);
        }
        return false;

      case 'exists':
        const shouldExist = expected !== false;
        const doesExist = actual !== undefined && actual !== null;
        return shouldExist ? doesExist : !doesExist;

      case 'in':
        if (Array.isArray(expected)) {
          return expected.includes(actual);
        }
        return false;

      default:
        return false;
    }
  }
}

import mongoose from 'mongoose';

export interface IndexAuditReport {
  timestamp: string;
  totalModelsAudited: number;
  healthyModels: number;
  modelsWithIssues: number;
  details: {
    modelName: string;
    collectionName: string;
    hasWorkspaceIndex: boolean;
    hasUserIndex: boolean;
    indexes: string[];
    warnings: string[];
  }[];
}

export class IndexAuditor {
  static async audit(): Promise<IndexAuditReport> {
    const models = mongoose.modelNames();
    const details: IndexAuditReport['details'] = [];
    let healthyCount = 0;
    let issuesCount = 0;

    for (const modelName of models) {
      try {
        const model = mongoose.model(modelName);
        const schema = model.schema;
        const collectionName = model.collection.name;

        const indexes = schema.indexes();
        const indexKeys = indexes.map(([fields]) => Object.keys(fields).join('_'));

        // Also check paths with index: true
        schema.eachPath((path, schemaType: any) => {
          if (schemaType._index) {
            indexKeys.push(path);
          }
        });

        const hasWorkspaceField = !!schema.path('workspaceId');
        const hasUserField = !!schema.path('userId');

        const hasWorkspaceIndex = !hasWorkspaceField || indexKeys.some(k => k.includes('workspaceId'));
        const hasUserIndex = !hasUserField || indexKeys.some(k => k.includes('userId'));

        const warnings: string[] = [];
        if (hasWorkspaceField && !hasWorkspaceIndex) {
          warnings.push(`Model '${modelName}' has workspaceId field but lacks an index on workspaceId`);
        }
        if (hasUserField && !hasUserIndex) {
          warnings.push(`Model '${modelName}' has userId field but lacks an index on userId`);
        }

        if (warnings.length > 0) {
          issuesCount++;
        } else {
          healthyCount++;
        }

        details.push({
          modelName,
          collectionName,
          hasWorkspaceIndex,
          hasUserIndex,
          indexes: indexKeys,
          warnings
        });
      } catch (err: any) {
        issuesCount++;
        details.push({
          modelName,
          collectionName: 'unknown',
          hasWorkspaceIndex: false,
          hasUserIndex: false,
          indexes: [],
          warnings: [`Error inspecting model: ${err.message}`]
        });
      }
    }

    return {
      timestamp: new Date().toISOString(),
      totalModelsAudited: models.length,
      healthyModels: healthyCount,
      modelsWithIssues: issuesCount,
      details
    };
  }
}

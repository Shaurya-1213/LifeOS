import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPermission extends IBaseModel {
  name: string;
  description: string;
  resourceType: string;
  action: string;
}

const PermissionSchema = new Schema<IPermission>({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  resourceType: { type: String, required: true },
  action: { type: String, required: true }
}, { timestamps: true });

applyBaseSchema(PermissionSchema);
export const PermissionModel = mongoose.model<IPermission>('Permission', PermissionSchema);

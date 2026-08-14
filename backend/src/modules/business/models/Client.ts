import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ClientType } from '../../../shared/constants/BusinessEnums';

export interface IClient extends IBaseModel {
  workspaceId?: string;
  clientType: ClientType;
  ownerId: mongoose.Types.ObjectId; // refs Person or Company
  company?: mongoose.Types.ObjectId; // ref Company (internal company that owns this client relation)
  status: string;
  notes?: string;
  favorite: boolean;
}

const clientSchema = new Schema<IClient>({
  workspaceId: { type: String, required: false },
  clientType: { type: String, enum: Object.values(ClientType), required: true },
  ownerId: { type: Schema.Types.ObjectId, required: true, refPath: 'clientType' },
  company: { type: Schema.Types.ObjectId, ref: 'Company', required: false },
  status: { type: String, required: true, default: 'Active' },
  notes: { type: String, required: false },
  favorite: { type: Boolean, default: false }
});

applyBaseSchema(clientSchema);

clientSchema.index({ workspaceId: 1 });
clientSchema.index({ status: 1 });

export const Client = mongoose.model<IClient>('Client', clientSchema);

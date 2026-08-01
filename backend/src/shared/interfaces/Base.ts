export interface IBaseEntity {
  _id: string;
  workspaceId?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  isDeleted: boolean;
}

export interface ILifeEntity extends IBaseEntity {
  favorite: boolean;
  attachments?: string[];
  notes?: string;
  searchText?: string;
  aiMetadata?: any;
}

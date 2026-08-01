import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { DocumentModel, IDocument } from '../models/Document';
import { DocumentVersion, IDocumentVersion } from '../models/DocumentVersion';
import { DocumentCategory, IDocumentCategory } from '../models/CategoryTag';
import { DocumentTag, IDocumentTag } from '../models/CategoryTag';

export class DocumentRepository extends BaseRepository<IDocument> {
  constructor() {
    super(DocumentModel);
  }
}

export class DocumentVersionRepository extends BaseRepository<IDocumentVersion> {
  constructor() {
    super(DocumentVersion);
  }
}

export class DocumentCategoryRepository extends BaseRepository<IDocumentCategory> {
  constructor() {
    super(DocumentCategory);
  }
}

export class DocumentTagRepository extends BaseRepository<IDocumentTag> {
  constructor() {
    super(DocumentTag);
  }
}

import { BaseService } from '../../../shared/services/BaseService';
import {
  DocumentRepository,
  DocumentVersionRepository,
  DocumentCategoryRepository,
  DocumentTagRepository
} from '../repositories/document.repository';
import { IDocument } from '../models/Document';
import { IDocumentVersion } from '../models/DocumentVersion';
import { IDocumentCategory } from '../models/CategoryTag';
import { IDocumentTag } from '../models/CategoryTag';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';

export class DocumentCategoryService extends BaseService<IDocumentCategory> {
  constructor(protected readonly repo: DocumentCategoryRepository) {
    super(repo);
    this.seedDefaultCategories();
  }

  private async seedDefaultCategories() {
    try {
      const existing = await this.repo.findAll({});
      if (existing.length === 0) {
        const defaults = [
          { name: 'Identity', color: '#1E88E5', isSystem: true },
          { name: 'Vehicle', color: '#E53935', isSystem: true },
          { name: 'Medical', color: '#43A047', isSystem: true },
          { name: 'Finance', color: '#FDD835', isSystem: true },
          { name: 'Legal', color: '#8E24AA', isSystem: true },
          { name: 'Education', color: '#F4511E', isSystem: true }
        ];
        // Cannot reliably bulk create via BaseService, use simple loop
        for (const cat of defaults) {
          await this.repo.create(cat as any);
        }
      }
    } catch (err) {
      console.error('Error seeding default document categories:', err);
    }
  }
}

export class DocumentTagService extends BaseService<IDocumentTag> {
  constructor(protected readonly repo: DocumentTagRepository) {
    super(repo);
  }
}

export class DocumentService extends BaseService<IDocument> {
  constructor(protected readonly repo: DocumentRepository) {
    super(repo);
  }
}

export class DocumentVersionService extends BaseService<IDocumentVersion> {
  constructor(protected readonly repo: DocumentVersionRepository) {
    super(repo);
  }
}

// --- Timeline Provider ---
export class DocumentTimelineProvider implements ITimelineProvider {
  constructor(
    private docRepo: DocumentRepository,
    private versionRepo: DocumentVersionRepository
  ) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter = { createdBy: userId, isDeleted: false };
    const events: ITimelineEvent[] = [];

    const docs = await this.docRepo.findAll(filter);
    const versions = await this.versionRepo.findAll(filter);

    docs.forEach(d => {
      events.push({
        id: `doc_add_${d._id}`,
        type: 'Document',
        title: `Document Added: ${d.title}`,
        date: d.createdAt,
        imageUrl: d.thumbnail,
        meta: { action: 'Document Added' }
      });
      // Mock logic: check expiry
      if (d.issueDate) {
         // Renewed or Issued
      }
    });

    versions.forEach(v => {
      events.push({
        id: `doc_ver_${v._id}`,
        type: 'Document',
        title: `Version ${v.versionNumber} Uploaded`,
        date: v.uploadedDate,
        description: v.changeSummary,
        meta: { action: 'Version Added' }
      });
    });

    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Analytics Service ---
export class DocumentAnalyticsService {
  constructor(
    private docRepo: DocumentRepository,
    private categoryRepo: DocumentCategoryRepository,
    private versionRepo: DocumentVersionRepository
  ) {}

  async getAnalytics(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [docs, versions] = await Promise.all([
      this.docRepo.findAll(filter),
      this.versionRepo.findAll(filter)
    ]);

    const totalDocuments = docs.length;
    let totalStorage = 0;
    let largestSize = 0;
    
    versions.forEach(v => {
      totalStorage += v.fileMetadata.fileSize;
      if (v.fileMetadata.fileSize > largestSize) {
        largestSize = v.fileMetadata.fileSize;
      }
    });

    const averageFileSize = totalDocuments > 0 ? (totalStorage / versions.length) : 0;
    
    // OCR Completed
    const ocrCompleted = docs.filter(d => d.aiMetadata?.ocrMetadata).length;
    
    return {
      totalDocuments,
      categories: [], // mock
      storage: totalStorage,
      largestFiles: [], // mock
      expired: 0, // mock
      expiring: 0, // mock
      ocrCompleted,
      versions: versions.length,
      averageFileSize
    };
  }
}

// --- Dashboard Service ---
export class DocumentDashboardService {
  constructor(
    private docRepo: DocumentRepository,
    private categoryRepo: DocumentCategoryRepository,
    private timelineService: TimelineAggregationService
  ) {}

  async getDashboardSummary(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [docs, categories, timelinePreview] = await Promise.all([
      this.docRepo.findAll(filter),
      this.categoryRepo.findAll(filter),
      this.timelineService.getTimeline(userId).then(t => t.slice(0, 10))
    ]);

    const recent = [...docs].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 5);
    const favorites = docs.filter(d => d.favorite);
    const expiring: IDocument[] = []; // mock
    const expired: IDocument[] = []; // mock
    
    // ocrStatus
    const ocrCompletedCount = docs.filter(d => d.aiMetadata?.ocrMetadata).length;

    return {
      recent,
      favorites,
      expiring,
      expired,
      categories,
      storageUsed: 0, // mock
      timelinePreview,
      ocrStatus: { total: docs.length, completed: ocrCompletedCount },
      recentlyUploaded: recent
    };
  }
}

import { IContextProvider } from '../../../../interfaces/ai/AI';
import { FavoriteModel } from '../../../../../modules/favorites/models/Favorite';

export class FavoritesContextProvider implements IContextProvider {
  name = 'Favorites';
  priority = 75;

  async getContext(userId: string, workspaceId?: string): Promise<any> {
    try {
      const ws = workspaceId || 'default';
      const filter: any = {
        userId,
        isDeleted: false
      };
      if (ws !== 'default') filter.workspaceId = ws;
      else filter.workspaceId = { $in: ['default', null, undefined] };

      const favorites = await FavoriteModel.find(filter).sort({ createdAt: -1 }).limit(5).lean();
      return favorites.map(f => ({
        entityType: f.entityType,
        title: f.title,
        subtitle: f.subtitle
      }));
    } catch {
      return [];
    }
  }

  async health(): Promise<boolean> {
    return true;
  }
}

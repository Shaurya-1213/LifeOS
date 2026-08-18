import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { documentApi } from './documents.endpoints';
import { IDocument, IDocumentVersion, IDocumentCategory, IDocumentTag } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const documentKeys = {
  all: (workspaceId: string = 'default') => ['documents', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'dashboard'] as const,
  analytics: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'analytics'] as const,
  documents: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'docs'] as const,
  document: (workspaceId: string = 'default', id: string = '') => [...documentKeys.all(workspaceId), 'docs', id] as const,
  categories: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'categories'] as const,
  tags: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'tags'] as const,
  versions: (workspaceId: string = 'default') => [...documentKeys.all(workspaceId), 'versions'] as const,
  version: (workspaceId: string = 'default', id: string = '') => [...documentKeys.all(workspaceId), 'versions', id] as const,
};

// Queries
export const useDocumentDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.dashboard(workspaceId), queryFn: documentApi.getDashboard });
};

export const useDocumentAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.analytics(workspaceId), queryFn: documentApi.getAnalytics });
};

export const useDocuments = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.documents(workspaceId), queryFn: documentApi.getDocuments });
};

export const useDocument = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: documentKeys.document(workspaceId, id),
    queryFn: () => documentApi.getDocumentById(id),
    enabled: !!id,
  });
};

export const useDocumentCategories = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.categories(workspaceId), queryFn: documentApi.getCategories });
};

export const useDocumentTags = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.tags(workspaceId), queryFn: documentApi.getTags });
};

export const useDocumentVersions = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: documentKeys.versions(workspaceId), queryFn: documentApi.getVersions });
};

export const useDocumentVersion = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: documentKeys.version(workspaceId, id),
    queryFn: () => documentApi.getVersionById(id),
    enabled: !!id,
  });
};

// Mutations
export const useCreateDocument = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IDocument>) => documentApi.createDocument(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateDocument = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IDocument> }) =>
      documentApi.updateDocument(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.document(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => documentApi.deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics(workspaceId) });
    },
  });
};

export const useCreateDocumentCategory = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IDocumentCategory>) => documentApi.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.categories(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard(workspaceId) });
    },
  });
};

export const useCreateDocumentTag = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IDocumentTag>) => documentApi.createTag(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.tags(workspaceId) });
    },
  });
};

export const useCreateDocumentVersion = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IDocumentVersion>) => documentApi.createVersion(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.versions(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics(workspaceId) });
    },
  });
};

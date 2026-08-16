import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { documentApi } from './documents.endpoints';
import { IDocument, IDocumentVersion, IDocumentCategory, IDocumentTag } from '../types';

export const documentKeys = {
  all: ['documents'] as const,
  dashboard: () => [...documentKeys.all, 'dashboard'] as const,
  analytics: () => [...documentKeys.all, 'analytics'] as const,
  documents: () => [...documentKeys.all, 'docs'] as const,
  document: (id: string) => [...documentKeys.all, 'docs', id] as const,
  categories: () => [...documentKeys.all, 'categories'] as const,
  tags: () => [...documentKeys.all, 'tags'] as const,
  versions: () => [...documentKeys.all, 'versions'] as const,
  version: (id: string) => [...documentKeys.all, 'versions', id] as const,
};

// Queries
export const useDocumentDashboard = () =>
  useQuery({ queryKey: documentKeys.dashboard(), queryFn: documentApi.getDashboard });

export const useDocumentAnalytics = () =>
  useQuery({ queryKey: documentKeys.analytics(), queryFn: documentApi.getAnalytics });

export const useDocuments = () =>
  useQuery({ queryKey: documentKeys.documents(), queryFn: documentApi.getDocuments });

export const useDocument = (id: string) =>
  useQuery({
    queryKey: documentKeys.document(id),
    queryFn: () => documentApi.getDocumentById(id),
    enabled: !!id,
  });

export const useDocumentCategories = () =>
  useQuery({ queryKey: documentKeys.categories(), queryFn: documentApi.getCategories });

export const useDocumentTags = () =>
  useQuery({ queryKey: documentKeys.tags(), queryFn: documentApi.getTags });

export const useDocumentVersions = () =>
  useQuery({ queryKey: documentKeys.versions(), queryFn: documentApi.getVersions });

export const useDocumentVersion = (id: string) =>
  useQuery({
    queryKey: documentKeys.version(id),
    queryFn: () => documentApi.getVersionById(id),
    enabled: !!id,
  });

// Mutations
export const useCreateDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IDocument>) => documentApi.createDocument(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents() });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics() });
    },
  });
};

export const useUpdateDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IDocument> }) =>
      documentApi.updateDocument(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents() });
      queryClient.invalidateQueries({ queryKey: documentKeys.document(variables.id) });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics() });
    },
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => documentApi.deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.documents() });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics() });
    },
  });
};

export const useCreateDocumentCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IDocumentCategory>) => documentApi.createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.categories() });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard() });
    },
  });
};

export const useCreateDocumentTag = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IDocumentTag>) => documentApi.createTag(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.tags() });
    },
  });
};

export const useCreateDocumentVersion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IDocumentVersion>) => documentApi.createVersion(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: documentKeys.versions() });
      queryClient.invalidateQueries({ queryKey: documentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: documentKeys.analytics() });
    },
  });
};

import { useQuery } from '@tanstack/react-query';
import { documentApi } from './documents.endpoints';

export const documentKeys = {
  all: ['documents'] as const,
  dashboard: () => [...documentKeys.all, 'dashboard'] as const,
  analytics: () => [...documentKeys.all, 'analytics'] as const,
  documents: () => [...documentKeys.all, 'docs'] as const,
  versions: () => [...documentKeys.all, 'versions'] as const,
};

export const useDocumentDashboard = () => useQuery({ queryKey: documentKeys.dashboard(), queryFn: documentApi.getDashboard });
export const useDocumentAnalytics = () => useQuery({ queryKey: documentKeys.analytics(), queryFn: documentApi.getAnalytics });
export const useDocuments = () => useQuery({ queryKey: documentKeys.documents(), queryFn: documentApi.getDocuments });
export const useVersions = () => useQuery({ queryKey: documentKeys.versions(), queryFn: documentApi.getVersions });

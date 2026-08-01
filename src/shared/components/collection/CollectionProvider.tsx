import React, { createContext, useContext } from 'react';
import { useCollection } from '../../architecture/collection/useCollection';

const CollectionContext = createContext<ReturnType<typeof useCollection> | null>(null);

export function CollectionProvider({ children, initialData = [] }: { children: React.ReactNode, initialData?: any[] }) {
  const collection = useCollection(initialData);
  
  return (
    <CollectionContext.Provider value={collection}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollectionContext() {
  const context = useContext(CollectionContext);
  if (!context) throw new Error('useCollectionContext must be used within CollectionProvider');
  return context;
}

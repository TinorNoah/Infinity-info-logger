import { QueryClient } from '@tanstack/react-query';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';


export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            gcTime: 1000 * 60 * 60 * 24, // 24 hours
            staleTime: 1000 * 60 * 60 * 24, // 24 hours (data is static mostly)
            retry: 1,
        },
    },
});

const localStoragePersister = createSyncStoragePersister({
    storage: window.localStorage,
    key: 'infinity_query_cache',
});

export const persistOptions = {
    persister: localStoragePersister,
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
};

// We will initialize persistence in the main app entry or a provider wrapper

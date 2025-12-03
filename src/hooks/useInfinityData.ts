import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import {
    type ApiResponse,
    type Workspace,
    type Board,
    type Folder,
    type Item,
    type Attribute,
    type Member
} from '@/types/infinity';

// Helper to fetch data
const fetchData = async <T>(url: string, params?: Record<string, any>) => {
    const defaultParams = {
        limit: 100,
        sort_by: 'created_at',
        sort_direction: 'desc',
    };
    const { data } = await api.get<ApiResponse<T>>(url, { params: { ...defaultParams, ...params } });
    return data.data;
};

export function useWorkspaces() {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['workspaces'],
        queryFn: () => fetchData<Workspace>('/workspaces'),
        enabled: isAuthenticated,
    });
}

export function useBoards(workspaceId: number | undefined) {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['boards', workspaceId],
        queryFn: () => fetchData<Board>(`/workspaces/${workspaceId}/boards`),
        enabled: isAuthenticated && !!workspaceId,
    });
}

export function useMembers(workspaceId: number | undefined) {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['members', workspaceId],
        queryFn: () => fetchData<Member>(`/workspaces/${workspaceId}/members`),
        enabled: isAuthenticated && !!workspaceId,
    });
}

export function useFolders(workspaceId: number | undefined, boardId: string | undefined) {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['folders', workspaceId, boardId],
        queryFn: () => fetchData<Folder>(`/workspaces/${workspaceId}/boards/${boardId}/folders`),
        enabled: isAuthenticated && !!workspaceId && !!boardId,
    });
}

export function useAttributes(workspaceId: number | undefined, boardId: string | undefined) {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['attributes', workspaceId, boardId],
        queryFn: () => fetchData<Attribute>(`/workspaces/${workspaceId}/boards/${boardId}/attributes`),
        enabled: isAuthenticated && !!workspaceId && !!boardId,
    });
}

export function useItems(workspaceId: number | undefined, boardId: string | undefined, folderId: string | undefined) {
    const { isAuthenticated } = useAuth();
    return useQuery({
        queryKey: ['items', workspaceId, boardId, folderId],
        queryFn: () => fetchData<Item>(`/workspaces/${workspaceId}/boards/${boardId}/items`, {
            folder_id: folderId,
            'expand[0]': 'values'
        }),
        enabled: isAuthenticated && !!workspaceId && !!boardId && !!folderId,
    });
}
// Backend Hooks
export function useBackendItems(folderId: string) {
    return useQuery({
        queryKey: ['backend-items', folderId],
        queryFn: async () => {
            const res = await fetch(`http://localhost:3000/api/folders/${folderId}/items`);
            if (!res.ok) throw new Error('Failed to fetch items from backend');
            return res.json();
        },
        enabled: !!folderId,
    });
}

export function useSync() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ apiKey, workspaceId }: { apiKey: string; workspaceId: number }) => {
            const res = await fetch('http://localhost:3000/api/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ apiKey, workspaceId }),
            });
            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || 'Sync failed');
            }
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['backend-items'] });
            queryClient.invalidateQueries({ queryKey: ['stats'] });
            queryClient.invalidateQueries({ queryKey: ['activity'] });
        },
    });
}

export function useStats() {
    return useQuery({
        queryKey: ['stats'],
        queryFn: async () => {
            const res = await fetch('http://localhost:3000/api/stats');
            if (!res.ok) throw new Error('Failed to fetch stats');
            return res.json();
        },
    });
}

export function useActivity() {
    return useQuery({
        queryKey: ['activity'],
        queryFn: async () => {
            const res = await fetch('http://localhost:3000/api/activity');
            if (!res.ok) throw new Error('Failed to fetch activity');
            return res.json();
        },
    });
}

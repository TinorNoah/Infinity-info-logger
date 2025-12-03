import { useNavigation } from '@/context/NavigationContext';
import { ItemList } from './ItemList';
import { AttributeList } from './AttributeList';
import { MemberList } from './MemberList';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Folder as FolderIcon, Users, Info, RefreshCw, Database, LayoutDashboard, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useBackendItems, useSync, useMembers, useBoards, useFolders, useAttributes, useWorkspaces } from '@/hooks/useInfinityData';
import { ItemsTable } from './ItemsTable';
import { toast } from 'sonner';
import { DashboardView } from './DashboardView';
import { StatsCard } from './StatsCard';
import { CopyButton } from './CopyButton';

export function MainContent() {
    const { selectedType, selectedId, parentId, grandparentId } = useNavigation();
    const { apiKey } = useAuth();
    const { mutate: sync, isPending: isSyncing } = useSync();

    const handleSync = () => {
        if (selectedType === 'workspace' && selectedId) {
            sync({ apiKey, workspaceId: Number(selectedId) }, {
                onSuccess: () => toast.success('Sync completed successfully!'),
                onError: (err: Error) => toast.error(`Sync failed: ${err.message}`),
            });
        } else {
            toast.error("Please select a Workspace to sync.");
        }
    };

    // Fetch data for stats and headers
    const { data: workspaces } = useWorkspaces();
    const { data: members } = useMembers(selectedType === 'workspace' ? Number(selectedId) : 0);
    const { data: boards } = useBoards(selectedType === 'workspace' ? Number(selectedId) : 0);

    // For Board View: Fetch boards of the parent workspace to get current board name
    const { data: parentWorkspaceBoards } = useBoards(selectedType === 'board' ? Number(parentId) : 0);

    // For Folder View: Fetch folders of the parent board to get current folder name
    const { data: parentBoardFolders } = useFolders(selectedType === 'folder' ? Number(grandparentId) : 0, selectedType === 'folder' ? parentId! : '');

    const { data: folders } = useFolders(selectedType === 'board' ? Number(parentId) : 0, selectedType === 'board' ? selectedId! : '');
    const { data: attributes } = useAttributes(selectedType === 'board' ? Number(parentId) : 0, selectedType === 'board' ? selectedId! : '');

    // Fetch backend items if a folder is selected
    const { data: backendItems } = useBackendItems(selectedType === 'folder' ? selectedId! : '');

    // Helper to get current entity details
    const currentWorkspace = selectedType === 'workspace' ? workspaces?.find(w => w.id === Number(selectedId)) : null;
    const currentBoard = selectedType === 'board' ? parentWorkspaceBoards?.find(b => b.id === selectedId) : null;
    const currentFolder = selectedType === 'folder' ? parentBoardFolders?.find(f => f.id === selectedId) : null;

    if (!selectedType || selectedType === 'dashboard') {
        return <DashboardView />;
    }

    return (
        <div className="h-full overflow-y-auto p-6 relative space-y-8">
            {selectedType === 'workspace' && selectedId && (
                <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h2 className="text-3xl font-bold tracking-tight">{currentWorkspace?.name || 'Workspace'}</h2>
                                <CopyButton text={currentWorkspace?.name || ''} className="text-muted-foreground hover:text-foreground" />
                                <div className="flex items-center gap-1 text-lg text-muted-foreground font-mono ml-2">
                                    <span>ID {selectedId}</span>
                                    <CopyButton text={selectedId} />
                                </div>
                            </div>
                            <p className="text-muted-foreground">Manage members and sync data.</p>
                        </div>
                        <Button onClick={handleSync} disabled={isSyncing} className="gap-2">
                            {isSyncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                            {isSyncing ? 'Syncing...' : 'Sync to Database'}
                        </Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <StatsCard title="Total Members" value={members?.length || 0} icon={Users} />
                        <StatsCard title="Total Boards" value={boards?.length || 0} icon={LayoutDashboard} />
                    </div>

                    <Card className="bg-card/40 backdrop-blur-sm border-white/10">
                        <CardHeader>
                            <CardTitle className="text-lg">Members List</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <MemberList workspaceId={Number(selectedId)} />
                        </CardContent>
                    </Card>
                </div>
            )}

            {selectedType === 'board' && selectedId && parentId && (
                <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <Info className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <h2 className="text-2xl font-bold tracking-tight">{currentBoard?.name || 'Board'}</h2>
                                    <CopyButton text={currentBoard?.name || ''} className="text-muted-foreground hover:text-foreground" />
                                    <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono">
                                        <span>ID {selectedId}</span>
                                        <CopyButton text={selectedId} />
                                    </div>
                                </div>
                                <p className="text-muted-foreground">View folders and attributes.</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <StatsCard title="Total Folders" value={folders?.length || 0} icon={FolderIcon} />
                        <StatsCard title="Total Attributes" value={attributes?.length || 0} icon={FileText} />
                    </div>

                    <Card className="bg-card/40 backdrop-blur-sm border-white/10">
                        <CardHeader>
                            <CardTitle className="text-lg">Attributes</CardTitle>
                            <CardDescription>Custom fields and attributes used in this board.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <AttributeList workspaceId={Number(parentId)} boardId={selectedId} />
                        </CardContent>
                    </Card>
                </div>
            )}

            {selectedType === 'folder' && selectedId && parentId && grandparentId && (
                <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <FolderIcon className="w-6 h-6 text-amber-500" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3">
                                    <h2 className="text-2xl font-bold tracking-tight">{currentFolder?.name || 'Folder'}</h2>
                                    <CopyButton text={currentFolder?.name || ''} className="text-muted-foreground hover:text-foreground" />
                                    <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono">
                                        <span>ID {selectedId}</span>
                                        <CopyButton text={selectedId} />
                                    </div>
                                </div>
                                <p className="text-muted-foreground">Browse items within this folder.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">
                                {backendItems ? 'Viewing from Database' : 'Viewing from API'}
                            </span>
                        </div>
                    </div>

                    {backendItems && backendItems.length > 0 ? (
                        <ItemsTable data={backendItems} attributes={attributes} />
                    ) : (
                        <div className="space-y-4">
                            <div className="p-4 border border-amber-500/20 bg-amber-500/5 rounded-lg text-amber-200 text-sm flex items-center gap-2">
                                <Info className="w-4 h-4" />
                                No items in database. Go to Workspace and click "Sync" to populate the database.
                            </div>
                            <ItemList workspaceId={Number(grandparentId)} boardId={parentId} folderId={selectedId} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

import { CopyButton } from '@/components/CopyButton';
import { useFolders } from '@/hooks/useInfinityData';
import { Badge } from '@/components/ui/badge';
import { Folder as FolderIcon } from 'lucide-react';
import { useNavigation } from '@/context/NavigationContext';
import { cn } from '@/lib/utils';

interface FolderListProps {
    workspaceId: number;
    boardId: string;
}

export function FolderList({ workspaceId, boardId }: FolderListProps) {
    const { data: folders, isLoading, error } = useFolders(workspaceId, boardId);
    const { selectItem, selectedId, selectedType } = useNavigation();

    if (isLoading) return <div className="text-xs text-muted-foreground pl-8 py-2">Loading folders...</div>;
    if (error) return <div className="text-xs text-red-400 pl-8 py-2">Error loading folders</div>;
    if (!folders?.length) return <div className="text-xs text-muted-foreground pl-8 py-2">No folders found.</div>;

    return (
        <div className="space-y-1 mt-1">
            {folders.map((folder) => {
                const isSelected = selectedType === 'folder' && selectedId === folder.id;

                return (
                    <div
                        key={folder.id}
                        className={cn(
                            "relative group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors",
                            isSelected ? "bg-primary/20 text-primary" : "hover:bg-muted/30 text-muted-foreground hover:text-foreground"
                        )}
                        onClick={(e) => {
                            e.stopPropagation();
                            selectItem('folder', folder.id, String(workspaceId), boardId);
                        }}
                    >
                        {/* Hierarchy Line */}
                        <div className="absolute left-[-12px] top-0 bottom-0 w-px bg-border/50" />
                        {/* Horizontal connector */}
                        <div className="absolute left-[-12px] top-1/2 w-3 h-px bg-border/50" />

                        <FolderIcon className={cn("w-4 h-4 shrink-0", isSelected ? "fill-primary/20" : "fill-amber-500/10 text-amber-500/80")} />
                        <span className="text-sm font-medium truncate flex-1">{folder.name}</span>

                        <div className={cn("flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity", isSelected && "opacity-100")}>
                            <Badge variant="secondary" className="font-mono text-[10px] bg-background/50 h-5 px-1">
                                {folder.id}
                            </Badge>
                            <CopyButton text={folder.id} iconSize={10} className="h-5 w-5" />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

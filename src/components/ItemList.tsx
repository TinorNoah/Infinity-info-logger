
import { CopyButton } from '@/components/CopyButton';
import { useItems } from '@/hooks/useInfinityData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';

export function ItemList({ workspaceId, boardId, folderId }: { workspaceId: number; boardId: string; folderId: string }) {
    const { data: items, isLoading } = useItems(workspaceId, boardId, folderId);

    if (isLoading) return <div className="text-xs text-muted-foreground">Loading items...</div>;
    if (!items?.length) return <div className="text-xs text-muted-foreground pl-2">No items found.</div>;

    return (
        <div className="space-y-2 mt-2">
            {items.map((item) => {
                // Try to find a meaningful name from values
                const nameValue = item.values.find(v => typeof v.data === 'string' && v.data.length > 0 && v.data.length < 50);
                const displayName = nameValue ? nameValue.data : 'Untitled Item';

                return (
                    <Card key={item.id} className="bg-card/30 border-white/5 hover:bg-card/50 hover:border-primary/20 transition-all duration-200 group">
                        <CardContent className="p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3 overflow-hidden flex-1">
                                <div className="p-1 rounded bg-blue-500/10">
                                    <FileText className="w-3 h-3 text-blue-400 shrink-0" />
                                </div>
                                <span className="text-sm truncate font-medium text-foreground/90" title={String(displayName)}>{displayName}</span>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <CopyButton text={String(displayName)} iconSize={10} className="h-5 w-5 shrink-0" />
                                </div>
                            </div>
                            <div className="flex items-center gap-1 ml-2 opacity-60 group-hover:opacity-100 transition-opacity">
                                <Badge variant="outline" className="font-mono text-[10px] bg-background/50 border-white/10">
                                    {item.id}
                                </Badge>
                                <CopyButton text={item.id} iconSize={10} className="h-5 w-5 shrink-0" />
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}

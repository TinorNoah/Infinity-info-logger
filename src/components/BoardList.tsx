import { CopyButton } from '@/components/CopyButton';
import { useBoards } from '@/hooks/useInfinityData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { LayoutDashboard } from 'lucide-react';
import { FolderList } from './FolderList';
import { useNavigation } from '@/context/NavigationContext';
import { cn } from '@/lib/utils';

export function BoardList({ workspaceId }: { workspaceId: number }) {
    const { data: boards, isLoading, error } = useBoards(workspaceId);
    const { selectItem, selectedId, selectedType } = useNavigation();

    if (isLoading) return <div className="text-xs text-muted-foreground pl-4 py-2">Loading boards...</div>;
    if (error) return <div className="text-xs text-red-400 pl-4 py-2">Error loading boards</div>;
    if (!boards?.length) return <div className="text-xs text-muted-foreground pl-4 py-2">No boards found.</div>;

    return (
        <Accordion type="single" collapsible className="w-full space-y-1">
            {boards.map((board) => {
                const isSelected = selectedType === 'board' && selectedId === board.id;

                return (
                    <AccordionItem key={board.id} value={board.id} className="border-0">
                        <AccordionTrigger
                            className={cn(
                                "hover:no-underline py-2 px-2 rounded-md transition-colors group",
                                isSelected ? "bg-primary/10" : "hover:bg-muted/30"
                            )}
                            onClick={() => {
                                // If clicking the trigger but not expanding, we still want to select
                                // But Accordion handles expansion. 
                                // We can just select here.
                                selectItem('board', board.id, String(workspaceId));
                            }}
                        >
                            <div className="flex items-center gap-2 w-full text-left overflow-hidden">
                                <div className={cn("p-1 rounded-md transition-colors shrink-0", isSelected ? "bg-primary/20 text-primary" : "bg-blue-500/10 text-blue-400")}>
                                    <LayoutDashboard className="w-3.5 h-3.5" />
                                </div>
                                <span className={cn("font-medium text-sm truncate flex-1", isSelected && "text-primary")}>{board.name}</span>
                                <div className={cn("flex items-center gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity", isSelected && "opacity-100")}>
                                    <Badge variant="outline" className="font-mono text-[10px] bg-background/50 border-white/10 h-5 px-1">
                                        ID: {board.id}
                                    </Badge>
                                    <CopyButton text={board.id} iconSize={10} className="h-5 w-5" />
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-1 pl-4 border-l border-white/5 ml-4">
                            <FolderList workspaceId={workspaceId} boardId={board.id} />
                        </AccordionContent>
                    </AccordionItem>
                );
            })}
        </Accordion>
    );
}

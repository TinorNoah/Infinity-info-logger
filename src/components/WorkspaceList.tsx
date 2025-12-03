import { CopyButton } from '@/components/CopyButton';
import { useWorkspaces } from '@/hooks/useInfinityData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { BoardList } from './BoardList';
import { useNavigation } from '@/context/NavigationContext';
import { cn } from '@/lib/utils';


export function WorkspaceList() {
    const { data: workspaces, isLoading, error } = useWorkspaces();
    const { selectItem, selectedId, selectedType } = useNavigation();

    if (isLoading) return <div className="text-center p-4 text-muted-foreground text-sm">Loading workspaces...</div>;
    if (error) return <div className="text-center p-4 text-red-400 text-sm">Error loading workspaces</div>;

    return (
        <Accordion type="single" collapsible className="w-full space-y-2">
            {workspaces?.map((workspace) => {
                const isSelected = selectedType === 'workspace' && selectedId === String(workspace.id);

                return (
                    <AccordionItem key={workspace.id} value={String(workspace.id)} className="border-0">
                        <AccordionTrigger
                            className={cn(
                                "hover:no-underline py-2 px-3 rounded-lg transition-all duration-200 group",
                                isSelected ? "bg-primary/10" : "hover:bg-white/5"
                            )}
                            onClick={() => selectItem('workspace', String(workspace.id))}
                        >
                            <div className="flex items-center gap-3 w-full text-left overflow-hidden">
                                <div className={cn("p-1.5 rounded-md transition-colors shrink-0", isSelected ? "bg-primary/20 text-primary" : "bg-primary/10 text-primary/70")}>
                                    <span className="font-bold text-xs">WS</span>
                                </div>
                                <div className="flex flex-col min-w-0 flex-1">
                                    <span className={cn("font-semibold text-sm truncate", isSelected && "text-primary")}>{workspace.name}</span>
                                </div>

                                <div className={cn("flex items-center gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity", isSelected && "opacity-100")}>
                                    <Badge variant="outline" className="font-mono text-[10px] bg-background/50 backdrop-blur-md border-white/10 h-5 px-1">
                                        {workspace.id}
                                    </Badge>
                                    <CopyButton text={String(workspace.id)} iconSize={10} className="h-5 w-5" />
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-1 pb-2 pl-3">
                            <BoardList workspaceId={workspace.id} />
                        </AccordionContent>
                    </AccordionItem>
                );
            })}
        </Accordion>
    );
}

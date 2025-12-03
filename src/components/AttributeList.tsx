
import { CopyButton } from '@/components/CopyButton';
import { useAttributes } from '@/hooks/useInfinityData';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

export function AttributeList({ workspaceId, boardId }: { workspaceId: number; boardId: string }) {
    const { data: attributes, isLoading } = useAttributes(workspaceId, boardId);

    if (isLoading) return <div className="text-xs text-muted-foreground">Loading attributes...</div>;
    if (!attributes?.length) return <div className="text-xs text-muted-foreground">No attributes found.</div>;

    return (
        <div className="rounded-md border border-white/10 overflow-hidden">
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent border-white/10">
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {attributes.map((attr) => (
                        <TableRow key={attr.id} className="hover:bg-muted/50 border-white/10">
                            <TableCell className="font-mono text-xs text-muted-foreground">
                                {attr.id}
                            </TableCell>
                            <TableCell className="font-medium">
                                {attr.name}
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline" className="text-[10px] bg-muted/30">
                                    {attr.type}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <CopyButton text={attr.id} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

import { useMembers } from '@/hooks/useInfinityData';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { CopyButton } from '@/components/CopyButton';

export function MemberList({ workspaceId }: { workspaceId: number }) {
    const { data: members, isLoading } = useMembers(workspaceId);

    if (isLoading) return <div className="text-sm text-muted-foreground">Loading members...</div>;

    if (!members?.length) return <div className="text-sm text-muted-foreground">No members found.</div>;

    return (
        <div className="rounded-md border border-white/10 overflow-hidden">
            <Table>
                <TableHeader className="bg-muted/50">
                    <TableRow className="hover:bg-transparent border-white/10">
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map((member) => (
                        <TableRow key={member.id} className="hover:bg-muted/50 border-white/10">
                            <TableCell className="font-mono text-xs text-muted-foreground">
                                {member.id}
                            </TableCell>
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary/80 to-purple-600/80 flex items-center justify-center text-[10px] text-white font-bold">
                                        {member.name.charAt(0).toUpperCase()}
                                    </div>
                                    {member.name}
                                </div>
                            </TableCell>
                            <TableCell className="text-right">
                                <CopyButton text={member.id.toString()} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

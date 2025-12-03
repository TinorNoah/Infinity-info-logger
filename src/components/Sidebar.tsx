import { useNavigation } from '@/context/NavigationContext';
import { WorkspaceList } from './WorkspaceList';
import { LayoutDashboard, Search, Settings, Home } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Sidebar() {
    const { selectItem, selectedType } = useNavigation();

    return (
        <div className="w-64 border-r border-white/10 bg-card/30 backdrop-blur-md flex flex-col h-full">
            <div className="p-4 border-b border-white/10">
                <div className="flex items-center gap-2 mb-6 px-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20">
                        <LayoutDashboard className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                        Infinity
                    </span>
                </div>

                <div className="space-y-1">
                    <Button
                        variant="ghost"
                        className={cn(
                            "w-full justify-start gap-2 text-muted-foreground hover:text-foreground hover:bg-white/5",
                            selectedType === 'dashboard' && "bg-white/10 text-foreground font-medium"
                        )}
                        onClick={() => selectItem('dashboard', 'dashboard')}
                    >
                        <Home className="w-4 h-4" />
                        Dashboard
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground hover:bg-white/5">
                        <Search className="w-4 h-4" />
                        Search
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground hover:bg-white/5">
                        <Settings className="w-4 h-4" />
                        Settings
                    </Button>
                </div>
            </div>

            <ScrollArea className="flex-1 py-4">
                <div className="px-4 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Workspaces
                </div>
                <WorkspaceList />
            </ScrollArea>

            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">US</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">User</p>
                        <p className="text-xs text-muted-foreground truncate">user@example.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

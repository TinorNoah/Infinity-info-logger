import { useAuth } from '@/context/AuthContext';
import { AuthInput } from '@/components/AuthInput';
import { Sidebar } from '@/components/Sidebar';
import { MainContent } from '@/components/MainContent';
import { NavigationProvider } from '@/context/NavigationContext';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { RefreshCw, LogOut, Infinity as InfinityIcon } from 'lucide-react';

function App() {
  const { isAuthenticated, setApiKey } = useAuth();
  const queryClient = useQueryClient();

  const handleRefresh = async () => {
    await queryClient.invalidateQueries();
    // Also refetch active queries
    await queryClient.refetchQueries();
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to clear the API Key?')) {
      setApiKey('');
      queryClient.clear();
    }
  };

  if (!isAuthenticated) {
    return <AuthInput />;
  }

  return (
    <NavigationProvider>
      <div className="h-screen bg-background text-foreground relative overflow-hidden flex flex-col">
        {/* Ambient Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px]" />
        </div>

        <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50 shrink-0 h-16">
          <div className="container mx-auto px-4 h-full flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <InfinityIcon className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Infinity Explorer
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="gap-2 hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden relative z-10">
          <Sidebar />
          <div className="flex-1 bg-background/50 backdrop-blur-sm">
            <MainContent />
          </div>
        </main>
      </div>
      <Toaster />
    </NavigationProvider>
  );
}

export default App;

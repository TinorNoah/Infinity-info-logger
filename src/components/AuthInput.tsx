import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Key } from 'lucide-react';

export function AuthInput() {
    const { apiKey, setApiKey } = useAuth();
    const [inputVal, setInputVal] = useState(apiKey);

    const handleSave = () => {
        setApiKey(inputVal);
    };

    const handleClear = () => {
        setApiKey('');
        setInputVal('');
    };

    if (apiKey) {
        return (
            <div className="flex items-center gap-4 p-4 border-b bg-muted/20">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Key className="w-4 h-4" />
                    <span>API Key is set</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleClear}>
                    Change Key
                </Button>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Infinity Hierarchy Explorer</CardTitle>
                    <CardDescription>
                        Enter your StartInfinity API Key to continue.
                        <br />
                        <span className="text-xs text-muted-foreground">
                            (Stored locally in your browser)
                        </span>
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="apiKey">API Key</Label>
                        <Input
                            id="apiKey"
                            type="password"
                            placeholder="sk_..."
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                        />
                    </div>
                    <Button className="w-full" onClick={handleSave} disabled={!inputVal}>
                        Access Dashboard
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

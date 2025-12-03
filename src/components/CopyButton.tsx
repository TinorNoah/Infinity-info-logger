import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CopyButtonProps {
    text: string;
    className?: string;
    iconSize?: number;
}

export function CopyButton({ text, className, iconSize = 12 }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent accordion/card clicks
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            className={cn("h-6 w-6 hover:bg-muted/50", className)}
            onClick={handleCopy}
            title="Copy to clipboard"
        >
            {copied ? (
                <Check size={iconSize} className="text-green-500" />
            ) : (
                <Copy size={iconSize} className="text-muted-foreground" />
            )}
        </Button>
    );
}

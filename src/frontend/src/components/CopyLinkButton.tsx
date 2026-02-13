import { useState } from 'react';
import { Link, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function CopyLinkButton() {
    const [copied, setCopied] = useState(false);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            toast.success('Link copied to clipboard! 💕');
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            toast.error('Failed to copy link');
        }
    };

    return (
        <Button
            onClick={handleCopyLink}
            variant="outline"
            size="sm"
            className="rounded-full"
        >
            {copied ? (
                <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied!
                </>
            ) : (
                <>
                    <Link className="h-4 w-4 mr-2" />
                    Copy Link
                </>
            )}
        </Button>
    );
}

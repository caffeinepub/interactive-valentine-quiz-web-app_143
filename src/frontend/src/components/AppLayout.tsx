import { ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-3xl">
                {children}
            </div>
            
            <footer className="mt-12 text-center text-sm text-muted-foreground">
                <p>
                    © {new Date().getFullYear()} • Built with ❤️ using{' '}
                    <a 
                        href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors underline"
                    >
                        caffeine.ai
                    </a>
                </p>
            </footer>
        </div>
    );
}

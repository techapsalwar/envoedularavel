import React from 'react';
import ModernHeader from '@/components/ModernHeader';
import type { PropsWithChildren } from 'react';

interface ModernLayoutProps extends PropsWithChildren {
    showHeader?: boolean;
    className?: string;
}

export default function ModernLayout({ 
    children, 
    showHeader = true, 
    className = '' 
}: ModernLayoutProps) {
    return (
        <div className={`min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black ${className}`}>
            {showHeader && <ModernHeader />}
            
            {/* Main Content */}
            <main className={`${showHeader ? 'pt-20' : ''} relative`}>
                {children}
            </main>

            {/* Background Pattern */}
            <div className="fixed inset-0 pointer-events-none opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,0.03)_25%,rgba(68,68,68,0.03)_50%,transparent_50%,transparent_75%,rgba(68,68,68,0.03)_75%)] bg-[length:60px_60px]" />
            </div>
        </div>
    );
}

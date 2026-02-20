import { AdminSidebar } from '@/components/admin-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import type React from 'react';

interface AdminLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
}

export default function AdminLayout({
    children,
    title,
    description,
}: AdminLayoutProps) {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                <AdminSidebar />
                <div className="flex-1 flex flex-col">
                    {(title || description) && (
                        <div className="border-b px-6 py-4">
                            {title && (
                                <h1 className="text-2xl font-bold">{title}</h1>
                            )}
                            {description && (
                                <p className="text-sm text-muted-foreground">
                                    {description}
                                </p>
                            )}
                        </div>
                    )}
                    <div className="flex-1 overflow-auto p-6">{children}</div>
                </div>
            </div>
        </SidebarProvider>
    );
}

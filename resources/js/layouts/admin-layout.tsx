import { AdminSidebar } from '@/components/admin-sidebar';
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
        <div className="flex min-h-screen w-full bg-white">
            <AdminSidebar />
            <div className="flex-1 flex flex-col">
                {(title || description) && (
                    <div className="border-b px-6 py-4 bg-white">
                        {title && (
                            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                        )}
                        {description && (
                            <p className="text-sm text-gray-600 mt-1">
                                {description}
                            </p>
                        )}
                    </div>
                )}
                <div className="flex-1 overflow-auto p-6 bg-gray-50">{children}</div>
            </div>
        </div>
    );
}

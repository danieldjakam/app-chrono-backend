import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Trophy, Users, Zap, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AdminSidebar() {
    const { url } = usePage();

    const isActive = (path: string) => url === path || url.startsWith(path + '/');

    const menuItems = [
        {
            label: 'Dashboard',
            icon: LayoutDashboard,
            href: '/admin/dashboard',
        },
        {
            label: 'Équipes',
            icon: Trophy,
            href: '/admin/teams',
        },
        {
            label: 'Joueurs',
            icon: Users,
            href: '/admin/players',
        },
        {
            label: 'Matchs',
            icon: Zap,
            href: '/admin/matches',
        },
        {
            label: 'Système de Points',
            icon: Settings,
            href: '/admin/point-system',
        },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
            <div className="border-b border-slate-700 p-4">
                <h2 className="text-xl font-bold">Admin</h2>
            </div>
            <nav className="flex-1 p-4">
                <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Menu</p>
                    <ul className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.href);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
                                            active
                                                ? 'bg-blue-600 text-white'
                                                : 'text-slate-300 hover:bg-slate-800'
                                        )}
                                    >
                                        <Icon className="h-5 w-5 flex-shrink-0" />
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>
        </aside>
    );
}

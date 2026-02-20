
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Trophy, Users, Zap, Settings } from 'lucide-react';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

export function AdminSidebar() {
    const { url } = usePage();

    const isActive = (path: string) => url.startsWith(path);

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
        <Sidebar>
            <SidebarHeader className="border-b">
                <h2 className="text-lg font-bold">Admin</h2>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive(item.href)}
                                        >
                                            <Link href={item.href}>
                                                <Icon className="h-4 w-4" />
                                                <span>{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}

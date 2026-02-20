import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import AdminLayout from '@/layouts/admin-layout';
import { Plus, Edit, Trash } from 'lucide-react';
import type { PaginatedResponse } from '@/types';

interface Team {
    id: number;
    nom: string;
    code: string;
    priorite: number;
}

interface Props {
    teams: Team[];
}

export default function TeamsIndex({ teams }: Props) {
    const handleDelete = (id: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette équipe?')) {
            router.delete(`/admin/teams/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Équipes"
            description="Manage teams participating in matches"
        >
            <Head title="Teams" />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Liste des équipes</h2>
                <Link href="/admin/teams/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter une équipe
                    </Button>
                </Link>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nom</TableHead>
                            <TableHead>Code</TableHead>
                            <TableHead>Priorité</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {teams.map((team) => (
                            <TableRow key={team.id}>
                                <TableCell className="font-medium">
                                    {team.nom}
                                </TableCell>
                                <TableCell>{team.code}</TableCell>
                                <TableCell>{team.priorite}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Link
                                        href={`/admin/teams/${team.id}/edit`}
                                    >
                                        <Button
                                            variant="outline"
                                            size="sm"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => handleDelete(team.id)}
                                    >
                                        <Trash className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}

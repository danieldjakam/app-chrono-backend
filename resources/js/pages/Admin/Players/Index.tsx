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
import { formatDate } from '@/lib/utils';

interface Player {
    id: number;
    prenom: string;
    nom: string;
    numero?: string;
    team?: {
        nom: string;
    };
}

interface Props {
    players: Player[];
    selectedTeam?: number;
    teams: Array<{ id: number; nom: string }>;
}

export default function PlayersIndex({ players, teams }: Props) {
    const handleDelete = (id: number) => {
        if (
            window.confirm(
                'Êtes-vous sûr de vouloir supprimer ce joueur?'
            )
        ) {
            router.delete(`/admin/players/${id}`);
        }
    };

    return (
        <AdminLayout
            title="Joueurs"
            description="Manage players for teams"
        >
            <Head title="Players" />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Liste des joueurs</h2>
                <Link href="/admin/players/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter un joueur
                    </Button>
                </Link>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Prénom</TableHead>
                            <TableHead>Nom</TableHead>
                            <TableHead>Numéro</TableHead>
                            <TableHead>Équipe</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {players.map((player) => (
                            <TableRow key={player.id}>
                                <TableCell>{player.prenom}</TableCell>
                                <TableCell className="font-medium">
                                    {player.nom}
                                </TableCell>
                                <TableCell>{player.numero}</TableCell>
                                <TableCell>{player.team?.nom}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Link
                                        href={`/admin/players/${player.id}/edit`}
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
                                        onClick={() => handleDelete(player.id)}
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

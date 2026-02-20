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
import { Plus, Edit, Trash, Eye } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Match {
    id: number;
    team_1_id: number;
    team_2_id: number;
    date_match: string;
    statut: 'planifie' | 'en_cours' | 'termine';
    score_team_1?: number;
    score_team_2?: number;
    team1?: { nom: string };
    team2?: { nom: string };
}

interface Props {
    matches: Match[];
}

export default function MatchesIndex({ matches }: Props) {
    const handleDelete = (id: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce match?')) {
            router.delete(`/admin/matches/${id}`);
        }
    };

    const getStatusColor = (statut: string) => {
        switch (statut) {
            case 'planifie':
                return 'bg-blue-100 text-blue-800';
            case 'en_cours':
                return 'bg-yellow-100 text-yellow-800';
            case 'termine':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AdminLayout
            title="Matchs"
            description="Manage matches and their compositions"
        >
            <Head title="Matches" />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Liste des matchs</h2>
                <Link href="/admin/matches/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Ajouter un match
                    </Button>
                </Link>
            </div>

            <div className="border rounded-lg overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Matchs</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Statut</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {matches.map((match) => (
                            <TableRow key={match.id}>
                                <TableCell className="font-medium">
                                    {match.team1?.nom} vs{' '}
                                    {match.team2?.nom}
                                </TableCell>
                                <TableCell>
                                    {formatDate(match.date_match)}
                                </TableCell>
                                <TableCell>
                                    {match.statut === 'termine'
                                        ? `${match.score_team_1} - ${match.score_team_2}`
                                        : '-'}
                                </TableCell>
                                <TableCell>
                                    <span
                                        className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(match.statut)}`}
                                    >
                                        {match.statut}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Link
                                        href={`/admin/matches/${match.id}/composition`}
                                    >
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            title="Composition"
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                    <Link
                                        href={`/admin/matches/${match.id}/edit`}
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
                                        onClick={() => handleDelete(match.id)}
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

import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AdminLayout from '@/layouts/admin-layout';
import { Save, ArrowLeft } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface Team {
    id: number;
    nom: string;
    code: string;
    logo?: string;
    description?: string;
    priorite: number;
}

interface Props {
    team?: Team;
}

export default function TeamForm({ team }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        nom: team?.nom ?? '',
        code: team?.code ?? '',
        description: team?.description ?? '',
        priorite: (team?.priorite ?? 0).toString(),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (team) {
            put(`/admin/teams/${team.id}`);
        } else {
            post('/admin/teams');
        }
    };

    return (
        <AdminLayout
            title={team ? 'Modifier l\'équipe' : 'Ajouter une équipe'}
        >
            <Head title={team ? 'Edit Team' : 'Create Team'} />

            <div className="max-w-2xl">
                <Link href="/admin/teams">
                    <Button variant="outline" className="mb-6">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour
                    </Button>
                </Link>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="nom">Nom de l'équipe</Label>
                        <Input
                            id="nom"
                            value={data.nom}
                            onChange={(e) => setData('nom', e.target.value)}
                            placeholder="ex: Paris Saint-Germain"
                            className={errors.nom ? 'border-red-500' : ''}
                        />
                        {errors.nom && (
                            <p className="text-sm text-red-500">{errors.nom}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="code">Code</Label>
                        <Input
                            id="code"
                            value={data.code}
                            onChange={(e) => setData('code', e.target.value)}
                            placeholder="ex: PSG"
                            className={errors.code ? 'border-red-500' : ''}
                        />
                        {errors.code && (
                            <p className="text-sm text-red-500">{errors.code}</p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="priorite">Priorité</Label>
                        <Input
                            id="priorite"
                            type="number"
                            value={data.priorite}
                            onChange={(e) => setData('priorite', e.target.value)}
                            min="0"
                            max="10"
                            className={
                                errors.priorite ? 'border-red-500' : ''
                            }
                        />
                        {errors.priorite && (
                            <p className="text-sm text-red-500">
                                {errors.priorite}
                            </p>
                        )}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                            placeholder="Description optionnelle"
                            rows={4}
                            className={
                                errors.description ? 'border-red-500' : ''
                            }
                        />
                        {errors.description && (
                            <p className="text-sm text-red-500">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <Button type="submit" disabled={processing}>
                        <Save className="mr-2 h-4 w-4" />
                        {team ? 'Mettre à jour' : 'Créer l\'équipe'}
                    </Button>
                </form>
            </div>
        </AdminLayout>
    );
}

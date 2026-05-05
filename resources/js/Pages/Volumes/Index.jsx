import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Index({ volumes }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        titre: '',
        annee: '',
        numero: '',
    });
    const flash = usePage().props.flash;

    const submit = (e) => {
        e.preventDefault();
        post(route('volumes.store'), {
            onFinish: () => reset('titre', 'annee', 'numero'),
            preserveScroll: true,
        });
    };

    const destroyVolume = (volumeId) => {
        if (!confirm('Supprimer ce volume ?')) {
            return;
        }
        post(route('volumes.destroy', volumeId), {
            method: 'delete',
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Gestion des Volumes</h2>}>
            <Head title="Volumes" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-lg bg-white p-6 shadow-sm">
                    <p className="text-sm text-gray-500">
                        Les volumes structurent les publications par année et numéro. Chaque volume contient des articles publiés et facilite la lecture organisée.
                    </p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900">Nouveau Volume</h3>
                    <form onSubmit={submit} className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="flex-1 min-w-0">
                            <input
                                type="text"
                                name="titre"
                                value={data.titre}
                                onChange={(e) => setData('titre', e.target.value)}
                                placeholder="Titre ex: Vol. 1"
                                className="w-full rounded-md border border-input-border px-3 py-2 shadow-sm focus:border-input-border-focus focus:ring-input-ring-focus"
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.titre}</p>
                        </div>
                        <div className="w-full sm:w-40">
                            <input
                                type="number"
                                name="annee"
                                value={data.annee}
                                onChange={(e) => setData('annee', e.target.value)}
                                placeholder="Année ex: 2024"
                                className="w-full rounded-md border border-input-border px-3 py-2 shadow-sm focus:border-input-border-focus focus:ring-input-ring-focus"
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.annee}</p>
                        </div>
                        <div className="w-full sm:w-40">
                            <input
                                type="number"
                                name="numero"
                                value={data.numero}
                                onChange={(e) => setData('numero', e.target.value)}
                                placeholder="Numéro ex: 1"
                                className="w-full rounded-md border border-input-border px-3 py-2 shadow-sm focus:border-input-border-focus focus:ring-input-ring-focus"
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.numero}</p>
                        </div>
                        <PrimaryButton disabled={processing}>Créer</PrimaryButton>
                    </form>
                </div>

                <div className="space-y-4">
                    {volumes.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-input-border bg-panel-bg p-6 text-center text-sm text-text-muted">
                            Aucun volume créé pour le moment.
                        </div>
                    ) : (
                        volumes.map((volume) => (
                            <div key={volume.id} className="rounded-lg border border-card-border bg-card-bg shadow-card">
                                <div className="flex flex-col gap-4 border-b border-divider px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {volume.titre} — Année {volume.annee} — N° {volume.numero}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">{volume.articles.length} article(s)</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => destroyVolume(volume.id)}
                                        className="inline-flex items-center rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                                    >
                                        Supprimer
                                    </button>
                                </div>
                                <div className="px-6 py-4">
                                    {volume.articles.length > 0 ? (
                                        <div className="overflow-x-auto">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Auteur</th>
                                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Statut</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-200 bg-white">
                                                    {volume.articles.map((article) => (
                                                        <tr key={article.id}>
                                                            <td className="px-4 py-3 text-sm text-table-text">{article.titre}</td>
                                                            <td className="px-4 py-3 text-sm text-table-text">{article.auteur?.name ?? '-'}</td>
                                                            <td className="px-4 py-3 text-sm text-table-text">{article.statut}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-gray-500">Aucun article dans ce volume.</p>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

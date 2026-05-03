import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import { Eye } from 'lucide-react';

export default function Index({ articles, volumes, annees, filters }) {
    const flash = usePage().props.flash;
    const { data, setData, get, processing } = useForm({
        volume_id: filters.volume_id || '',
        annee: filters.annee || '',
        search: filters.search || '',
    });

    const applyFilters = () => {
        get(route('publications'), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setData({ volume_id: '', annee: '', search: '' });
        get(route('publications'), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Publications Scientifiques</h2>}>
            <Head title="Publications" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-xl bg-slate-900 px-6 py-10 text-white shadow-sm mb-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Publications Scientifiques</h1>
                        <p className="mt-3 text-base text-slate-200">Découvrez les articles scientifiques validés et publiés</p>
                        <span className="mt-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                            {articles.length} article(s) publié(s)
                        </span>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <div className="space-y-4">
                        <div className="grid gap-4 lg:grid-cols-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Filtrer par Volume</label>
                                <select
                                    value={data.volume_id}
                                    onChange={(e) => setData('volume_id', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                                >
                                    <option value="">— Tous les volumes —</option>
                                    {volumes.map((volume) => (
                                        <option key={volume.id} value={volume.id}>
                                            {volume.titre} ({volume.annee} — N°{volume.numero})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Filtrer par Année</label>
                                <select
                                    value={data.annee}
                                    onChange={(e) => setData('annee', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                                >
                                    <option value="">— Toutes les années —</option>
                                    {annees.map((annee) => (
                                        <option key={annee} value={annee}>{annee}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Rechercher</label>
                                <input
                                    type="text"
                                    value={data.search}
                                    onChange={(e) => setData('search', e.target.value)}
                                    placeholder="Titre ou auteur..."
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-slate-500 focus:ring-slate-500"
                                />
                            </div>
                            <div className="lg:col-span-2 flex flex-col justify-end gap-3 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={applyFilters}
                                    disabled={processing}
                                    className="inline-flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
                                >
                                    Appliquer les filtres
                                </button>
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    disabled={processing}
                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Effacer les filtres
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {articles.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                                <p className="text-xl font-semibold text-slate-700">Aucun article trouvé</p>
                                <p className="mt-2 text-sm text-slate-500">Essayez d'ajuster les filtres pour voir d'autres publications.</p>
                            </div>
                        ) : (
                            articles.map((article) => (
                                <div key={article.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                    <div className="grid gap-6 lg:grid-cols-4 lg:items-center">
                                        <div className="lg:col-span-3">
                                            <h2 className="text-2xl font-semibold text-slate-900">{article.titre}</h2>
                                            <p className="mt-3 text-sm text-slate-500">
                                                <strong>{article.auteur?.name}</strong> • {new Date(article.created_at).toLocaleDateString('fr-FR')}
                                                {article.volume ? ` • ${article.volume.titre} — N°${article.volume.numero}` : ''}
                                            </p>
                                            <p className="mt-4 text-slate-600">{article.abstract?.slice(0, 200)}{article.abstract?.length > 200 ? '...' : ''}</p>
                                            <span className="mt-4 inline-flex items-center rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                                                Publié
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-center">
                                            <a
                                                href={`/storage/${article.fichier_pdf}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                                            >
                                                <Eye className="h-4 w-4" />
                                                Lire
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

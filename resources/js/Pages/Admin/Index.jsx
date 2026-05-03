import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

function statusBadge(statut) {
    switch (statut) {
        case 'soumis':
            return 'bg-slate-100 text-slate-800 border border-slate-200';
        case 'en_evaluation':
            return 'bg-amber-100 text-amber-800 border border-amber-200';
        case 'accepte':
            return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
        case 'rejete':
            return 'bg-red-100 text-red-800 border border-red-200';
        case 'correction':
            return 'bg-orange-100 text-orange-800 border border-orange-200';
        default:
            return 'bg-slate-100 text-slate-800 border border-slate-200';
    }
}

function decisionLabel(decision) {
    if (decision === 'accepte') return 'Accepté';
    if (decision === 'rejete') return 'Rejeté';
    if (decision === 'correction') return 'Correction';
    return 'En attente';
}

function DecisionForm({ article }) {
    const { data, setData, post, processing } = useForm({ statut: 'accepte' });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.decision', article.id), {
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="space-y-2">
            <select
                name="statut"
                value={data.statut}
                onChange={(e) => setData('statut', e.target.value)}
                className="rounded-md border-gray-300 text-sm focus:border-gray-500 focus:ring-gray-500"
            >
                <option value="accepte">✅ Accepter l'article</option>
                <option value="correction">⚠️ Demander des corrections</option>
                <option value="rejete">❌ Rejeter l'article</option>
            </select>
            <button
                type="submit"
                disabled={processing}
                className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
            >
                Confirmer
            </button>
        </form>
    );
}

function VolumeForm({ article, volumes }) {
    const volumeId = article.volume ? article.volume.id : '';
    const { data, setData, post, processing } = useForm({ volume_id: volumeId });

    const submit = (e) => {
        e.preventDefault();

        post(route('volumes.assign', article.id), {
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="space-y-2">
            <select
                name="volume_id"
                value={data.volume_id}
                onChange={(e) => setData('volume_id', e.target.value)}
                className="rounded-md border-gray-300 text-sm focus:border-gray-500 focus:ring-gray-500"
            >
                <option value="">— Aucun volume —</option>
                {volumes.map((volume) => (
                    <option key={volume.id} value={volume.id}>
                        {volume.titre} ({volume.annee} — N°{volume.numero})
                    </option>
                ))}
            </select>
            <button
                type="submit"
                disabled={processing}
                className="rounded bg-slate-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
            >
                Assigner
            </button>
        </form>
    );
}

export default function Index({ articles, totalArticles, acceptes, enEvaluation, totalUsers, volumes }) {
    const flash = usePage().props.flash;

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tableau de bord — Administrateur</h2>}>
            <Head title="Administration" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-lg bg-red-500 p-5 text-white shadow-sm">
                        <p className="text-sm">Total Articles</p>
                        <p className="mt-2 text-3xl font-semibold">{totalArticles}</p>
                    </div>
                    <div className="rounded-lg bg-green-500 p-5 text-white shadow-sm">
                        <p className="text-sm">Acceptés</p>
                        <p className="mt-2 text-3xl font-semibold">{acceptes}</p>
                    </div>
                    <div className="rounded-lg bg-yellow-500 p-5 text-white shadow-sm">
                        <p className="text-sm">En évaluation</p>
                        <p className="mt-2 text-3xl font-semibold">{enEvaluation}</p>
                    </div>
                    <div className="rounded-lg bg-sky-500 p-5 text-white shadow-sm">
                        <p className="text-sm">Utilisateurs</p>
                        <p className="mt-2 text-3xl font-semibold">{totalUsers}</p>
                    </div>
                </div>

                <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="border-b border-gray-200 bg-gray-50 px-4 py-4 sm:px-6">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="text-lg font-medium text-gray-900">Tous les articles</h3>
                            <Link
                                href={route('admin.users')}
                                className="inline-flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium text-white hover:bg-gray-900"
                            >
                                Gestion utilisateurs
                            </Link>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Auteur</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Évaluation reviewer</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Statut</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {articles.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-6 text-center text-sm text-gray-500">
                                            Aucun article
                                        </td>
                                    </tr>
                                ) : (
                                    articles.map((article) => (
                                        <tr key={article.id}>
                                            <td className="px-4 py-4 text-sm text-gray-700">{article.id}</td>
                                            <td className="px-4 py-4 text-sm text-gray-700">{article.titre}</td>
                                            <td className="px-4 py-4 text-sm text-gray-700">{article.auteur?.name}</td>
                                            <td className="px-4 py-4 text-sm text-gray-700 space-y-1">
                                                {article.reviews?.length > 0 ? (
                                                    article.reviews.map((review) => (
                                                        <div key={review.id}>
                                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                                                                review.decision === 'accepte'
                                                                    ? 'bg-emerald-100 text-emerald-800'
                                                                    : review.decision === 'rejete'
                                                                    ? 'bg-red-100 text-red-800'
                                                                    : 'bg-amber-100 text-amber-800'
                                                            }`}>
                                                                {decisionLabel(review.decision)}
                                                            </span>
                                                            {review.commentaire && (
                                                                <div className="text-xs text-gray-500">
                                                                    {review.commentaire.slice(0, 50)}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <span className="text-sm text-gray-500">Pas de reviewer</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-4 text-sm">
                                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusBadge(article.statut)}`}>
                                                    {article.statut.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-700">
                                                <div className="flex flex-col gap-2">
                                                    <a
                                                        href={`/storage/${article.fichier_pdf}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                                                    >
                                                        PDF
                                                    </a>
                                                    {article.statut === 'en_evaluation' && <DecisionForm article={article} />}
                                                    {article.statut === 'accepte' && (
                                                        <div className="space-y-2">
                                                            {article.volume && (
                                                                <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                                                                    Volume actuel : <strong>{article.volume.titre}</strong>
                                                                </div>
                                                            )}
                                                            <VolumeForm article={article} volumes={volumes} />
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

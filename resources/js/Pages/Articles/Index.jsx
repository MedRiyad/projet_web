import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

function CorrectionForm({ article }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        fichier_pdf: null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('articles.corriger', article.id), {
            onFinish: () => reset('fichier_pdf'),
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-3 rounded border border-yellow-200 bg-yellow-50 p-4">
            <label className="text-sm font-medium text-input-label">Soumettre correction</label>
            <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setData('fichier_pdf', e.target.files[0])}
                className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
            <InputError message={errors.fichier_pdf} className="mt-1" />
            <PrimaryButton disabled={processing}>Soumettre correction</PrimaryButton>
        </form>
    );
}

export default function Index({ articles }) {
    const flash = usePage().props.flash;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Mes Articles</h2>}
        >
            <Head title="Mes Articles" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-4 py-4 sm:px-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="text-lg font-medium text-gray-900">Liste de mes articles</h3>
                            <Link
                                href={route('articles.create')}
                                className="inline-flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm font-medium text-white hover:bg-gray-700"
                            >
                                Soumettre un article
                            </Link>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Statut</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Date soumission</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {articles.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-4 py-6 text-center text-sm text-gray-500">
                                            Aucun article soumis
                                        </td>
                                    </tr>
                                ) : (
                                    articles.map((article) => (
                                        <tr key={article.id}>
                                            <td className="px-4 py-4 text-sm text-table-text">{article.id}</td>
                                            <td className="px-4 py-4 text-sm text-table-text">{article.titre}</td>
                                            <td className="px-4 py-4 text-sm">
                                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                                    article.statut === 'soumis'
                                                        ? 'bg-slate-100 text-slate-800 border border-slate-200'
                                                        : article.statut === 'en_evaluation'
                                                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                                        : article.statut === 'accepte'
                                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                                        : article.statut === 'rejete'
                                                        ? 'bg-red-100 text-red-800 border border-red-200'
                                                        : 'bg-orange-100 text-orange-800 border border-orange-200'
                                                }`}>
                                                    {article.statut === 'correction' ? 'Correction demandée' : article.statut.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-sm text-table-text">
                                                {new Date(article.created_at).toLocaleDateString('fr-FR')}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-table-text flex items-center gap-2">
                                                <a
                                                    href={`/storage/${article.fichier_pdf}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center rounded-md border border-button-secondary-border bg-button-secondary-bg px-3 py-1.5 text-sm text-button-secondary-color hover:bg-button-secondary-hover-bg"
                                                >
                                                    Lire
                                                </a>

                                                {article.statut === 'soumis' && (
                                                    <Link
                                                        href={route('articles.edit', article.id)}
                                                        className="inline-flex items-center rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
                                                    >
                                                        Modifier
                                                    </Link>
                                                )}

                                                {article.statut === 'correction' && <CorrectionForm article={article} />}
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

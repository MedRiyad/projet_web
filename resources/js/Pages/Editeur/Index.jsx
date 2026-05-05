import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Select } from '@/components/base/select/select';

function AssignReviewerForm({ article, reviewers }) {
    const { data, setData, post, processing, reset } = useForm({ reviewer_id: reviewers[0]?.id ?? '' });

    const reviewerItems = reviewers.map((reviewer) => ({
        id: reviewer.id,
        label: reviewer.name,
    }));

    const submit = (e) => {
        e.preventDefault();
        post(route('editeur.assign', article.id), {
            onFinish: () => reset('reviewer_id'),
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-3 rounded border border-gray-200 bg-gray-50 p-4">
            <Select
                selectedKey={data.reviewer_id}
                onSelectionChange={(key) => setData('reviewer_id', key)}
                items={reviewerItems}
                placeholder="Sélectionner un reviewer"
            >
                {(item) => <Select.Item key={item.id}>{item.label}</Select.Item>}
            </Select>
            <PrimaryButton disabled={processing}>Assigner Reviewer</PrimaryButton>
        </form>
    );
}

export default function Index({ articles, reviewers }) {
    const flash = usePage().props.flash;

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Gestion des Articles — Éditeur</h2>}>
            <Head title="Gestion des Articles" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-4 py-4 sm:px-6">
                        <h3 className="text-lg font-medium text-gray-900">Tous les articles soumis</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Auteur</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Statut</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Date</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {articles.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-6 text-center text-sm text-gray-500">
                                            Aucun article soumis
                                        </td>
                                    </tr>
                                ) : (
                                    articles.map((article) => (
                                        <tr key={article.id}>
                                            <td className="px-4 py-4 text-sm text-table-text">{article.id}</td>
                                            <td className="px-4 py-4 text-sm text-table-text">{article.titre}</td>
                                            <td className="px-4 py-4 text-sm text-table-text">{article.auteur?.name}</td>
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
                                                    {article.statut.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4 text-sm text-table-text">{new Date(article.created_at).toLocaleDateString('fr-FR')}</td>
                                            <td className="px-4 py-4 text-sm text-table-text space-y-2">
                                                <a
                                                    href={`/storage/${article.fichier_pdf}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                                                >
                                                    PDF
                                                </a>
                                                {article.statut === 'soumis' && <AssignReviewerForm article={article} reviewers={reviewers} />}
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

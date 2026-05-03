import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm, usePage } from '@inertiajs/react';

function ReviewRow({ review }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        commentaire: '',
        decision: 'accepte',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('reviewer.evaluer', review.id), {
            onFinish: () => reset('commentaire', 'decision'),
            preserveScroll: true,
        });
    };

    return (
        <tr>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">{review.id}</td>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">{review.article?.titre}</td>
            <td className="px-4 py-4 text-sm text-gray-700">{review.article?.abstract?.slice(0, 80)}{review.article?.abstract?.length > 80 ? '...' : ''}</td>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">
                <a
                    href={`/storage/${review.article?.fichier_pdf}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                >
                    PDF
                </a>
            </td>
            <td className="whitespace-nowrap px-4 py-4 text-sm">
                {review.decision == null ? (
                    <span className="inline-flex rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold text-yellow-800">En attente</span>
                ) : review.decision === 'accepte' ? (
                    <span className="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">Accepté</span>
                ) : review.decision === 'accepte_correction' ? (
                    <span className="inline-flex rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">Correction</span>
                ) : (
                    <span className="inline-flex rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-800">Rejeté</span>
                )}
            </td>
            <td className="px-4 py-4 text-sm text-gray-700">
                {review.decision == null ? (
                    <form onSubmit={submit} className="space-y-3">
                        <textarea
                            value={data.commentaire}
                            onChange={(e) => setData('commentaire', e.target.value)}
                            placeholder="Entrez votre évaluation..."
                            rows={3}
                            className="block w-full rounded-md border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <select
                                value={data.decision}
                                onChange={(e) => setData('decision', e.target.value)}
                                className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            >
                                <option value="accepte">✅ Accepter</option>
                                <option value="accepte_correction">⚠️ Accepter avec corrections</option>
                                <option value="rejete">❌ Rejeter</option>
                            </select>
                            <PrimaryButton disabled={processing}>Évaluer</PrimaryButton>
                        </div>
                        <p className="text-sm text-red-600">{errors.commentaire}</p>
                    </form>
                ) : (
                    <span className="text-sm text-gray-500">Déjà évalué</span>
                )}
            </td>
        </tr>
    );
}

export default function Index({ reviews }) {
    const flash = usePage().props.flash;

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Articles à évaluer</h2>}>
            <Head title="Articles à évaluer" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                    <div className="border-b border-gray-200 px-4 py-4 sm:px-6">
                        <h3 className="text-lg font-medium text-gray-900">Mes articles assignés</h3>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Abstract</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">PDF</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Décision</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {reviews.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-6 text-center text-sm text-gray-500">
                                            Aucun article assigné
                                        </td>
                                    </tr>
                                ) : (
                                    reviews.map((review) => <ReviewRow key={review.id} review={review} />)
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

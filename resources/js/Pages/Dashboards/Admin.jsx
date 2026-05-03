import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head } from '@inertiajs/react';

export default function Admin({ totalArticles, acceptes, enEvaluation, totalUsers, heatmapData }) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard Admin</h2>}>
            <Head title="Dashboard Admin" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Total Articles</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{totalArticles || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Acceptés</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{acceptes || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">En évaluation</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{enEvaluation || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Utilisateurs</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{totalUsers || 0}</p>
                    </div>
                </div>

                <Heatmap data={heatmapData || []} title="Contributions (Articles soumis)" />
            </div>
        </AuthenticatedLayout>
    );
}

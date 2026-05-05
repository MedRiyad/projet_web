import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head } from '@inertiajs/react';

export default function Admin({ totalArticles, acceptes, enEvaluation, totalUsers, heatmapData }) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-text-heading">Dashboard Admin</h2>}>
            <Head title="Dashboard Admin" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">Total Articles</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{totalArticles || 0}</p>
                    </div>
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">Acceptés</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{acceptes || 0}</p>
                    </div>
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">En évaluation</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{enEvaluation || 0}</p>
                    </div>
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">Utilisateurs</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{totalUsers || 0}</p>
                    </div>
                </div>

                {/* <Heatmap data={heatmapData || []} title="Contributions (Articles soumis)" /> */}
            </div>
        </AuthenticatedLayout>
    );
}

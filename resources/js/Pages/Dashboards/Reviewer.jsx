import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head } from '@inertiajs/react';

export default function Reviewer({ articles_a_evaluer, evaluations_terminées, heatmapData }) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-text-heading">Dashboard Reviewer</h2>}>
            <Head title="Dashboard Reviewer" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">Articles à évaluer</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{articles_a_evaluer || 0}</p>
                    </div>
                    <div className="rounded-lg bg-kpi-bg p-5 shadow-card border border-kpi-border">
                        <p className="text-sm text-kpi-label">Évaluations terminées</p>
                        <p className="mt-2 text-3xl font-semibold text-kpi-value">{evaluations_terminées || 0}</p>
                    </div>
                </div>

                {/* <Heatmap data={heatmapData || []} title="Contributions (Évaluations soumises)" /> */}
            </div>
        </AuthenticatedLayout>
    );
}

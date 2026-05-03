import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head } from '@inertiajs/react';

export default function Reviewer({ articles_a_evaluer, evaluations_terminées, heatmapData }) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard Reviewer</h2>}>
            <Head title="Dashboard Reviewer" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Articles à évaluer</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{articles_a_evaluer || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Évaluations terminées</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{evaluations_terminées || 0}</p>
                    </div>
                </div>

                <Heatmap data={heatmapData || []} title="Contributions (Évaluations soumises)" />
            </div>
        </AuthenticatedLayout>
    );
}

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head } from '@inertiajs/react';

export default function Editeur({ soumissions, en_evaluation, decisions_prises, heatmapData }) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard Éditeur</h2>}>
            <Head title="Dashboard Éditeur" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Nouvelles soumissions</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{soumissions || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">En évaluation</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{en_evaluation || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Décisions prises</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{decisions_prises || 0}</p>
                    </div>
                </div>

                {/* <Heatmap data={heatmapData || []} title="Contributions (Articles évalués)" /> */}
            </div>
        </AuthenticatedLayout>
    );
}

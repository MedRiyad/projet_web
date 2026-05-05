import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Heatmap from '@/Components/Heatmap';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Auteur({ notifications, articleCount, awaitingCount, acceptedCount, heatmapData }) {
    const { post, processing } = useForm();

    const submit = (e) => {
        e.preventDefault();
        post(route('notifications.read'), { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-text-heading">Dashboard Auteur</h2>}>
            <Head title="Dashboard Auteur" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                {notifications?.length > 0 && (
                    <div className="rounded-lg border border-badge-warning-border bg-badge-warning-bg p-4 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-medium text-badge-warning-text">Notifications ({notifications.length})</h3>
                            <button
                                type="button"
                                onClick={submit}
                                disabled={processing}
                                className="rounded bg-warning px-3 py-2 text-sm font-medium text-void hover:bg-warning disabled:opacity-50"
                            >
                                Marquer tout comme lu
                            </button>
                        </div>

                        <div className="space-y-3">
                            {notifications.map((notification) => (
                                <div key={notification.id} className="rounded-md border border-badge-warning-border bg-card-bg p-4">
                                    <p className="text-sm font-semibold text-text-heading">{notification.data.titre}</p>
                                    <p className="text-sm text-gray-600">{notification.data.message}</p>
                                    <p className="text-xs text-gray-500">{notification.created_at}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Mes Articles</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{articleCount || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">En attente</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{awaitingCount || 0}</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-5 shadow-sm border border-slate-200">
                        <p className="text-sm text-slate-600">Acceptés</p>
                        <p className="mt-2 text-3xl font-semibold text-slate-900">{acceptedCount || 0}</p>
                    </div>
                </div>

                {/* <Heatmap data={heatmapData || []} title="Contributions (Articles soumis)" /> */}
            </div>
        </AuthenticatedLayout>
    );
}

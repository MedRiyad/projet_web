import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import TokenManager from '@/Components/TokenManager';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

function UserRow({ user }) {
    const initialRole = user.roles?.[0]?.name ?? 'auteur';
    const { data, setData, patch, delete: destroy, processing } = useForm({ role: initialRole });

    const updateRole = (e) => {
        e.preventDefault();
        patch(route('admin.users.role', user.id), {
            preserveScroll: true,
        });
    };

    const deleteUser = async () => {
        if (!confirm('Supprimer cet utilisateur ?')) {
            return;
        }

        destroy(route('admin.users.destroy', user.id), {
            preserveScroll: true,
        });
    };

    return (
        <tr>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">{user.id}</td>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">{user.name}</td>
            <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">{user.email}</td>
            <td className="whitespace-nowrap px-4 py-4 text-sm">
                <span className="inline-flex rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800">
                    {initialRole || 'Aucun'}
                </span>
            </td>
            <td className="whitespace-nowrap px-4 py-4 text-sm">
                <form onSubmit={updateRole} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <select
                        name="role"
                        value={data.role}
                        onChange={(e) => setData('role', e.target.value)}
                        className="rounded-md border-gray-300 px-2 py-1 text-sm focus:border-gray-500 focus:ring-gray-500"
                    >
                        <option value="admin">Admin</option>
                        <option value="editeur">Éditeur</option>
                        <option value="auteur">Auteur</option>
                        <option value="reviewer">Reviewer</option>
                    </select>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded bg-gray-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-900 disabled:opacity-50"
                    >
                        Changer
                    </button>
                </form>
            </td>
            <td className="whitespace-nowrap px-4 py-4 text-sm">
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Link
                        href={route('admin.users.edit', user.id)}
                        className="inline-flex items-center justify-center rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-amber-600"
                    >
                        Modifier
                    </Link>
                    <button
                        type="button"
                        onClick={deleteUser}
                        className="inline-flex items-center justify-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Supprimer
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default function Users({ users }) {
    const flash = usePage().props.flash;

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Gestion des Utilisateurs</h2>}>
            <Head title="Gestion Utilisateurs" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">Liste des utilisateurs</h3>
                            <p className="mt-1 text-sm text-gray-500">Modifier les rôles, éditer ou supprimer un compte.</p>
                        </div>
                        <Link
                            href={route('admin.users.create')}
                            className="inline-flex items-center rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                        >
                            Nouvel utilisateur
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Nom</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Rôle actuel</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Changer le rôle</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {users.map((user) => (
                                    <UserRow key={user.id} user={user} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-lg bg-white p-4 shadow-sm sm:p-6">
                    <TokenManager />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

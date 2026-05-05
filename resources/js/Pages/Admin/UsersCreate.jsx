import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { Select } from '@/components/base/select/select';

export default function UsersCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'auteur',
    });

    const roleItems = [
        { id: 'admin', label: 'Admin' },
        { id: 'auteur', label: 'Auteur' },
        { id: 'reviewer', label: 'Reviewer' },
    ];

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.users.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Créer un Utilisateur</h2>}>
            <Head title="Créer un Utilisateur" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-lg bg-white p-6 shadow-sm">
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <InputLabel htmlFor="name" value="Nom" />
                            <TextInput
                                id="name"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                        </div>

                        <div>
                            <InputLabel htmlFor="email" value="Email" />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                        </div>

                        <div>
                            <InputLabel htmlFor="password" value="Mot de passe" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                        </div>

                        <div>
                            <InputLabel htmlFor="role" value="Rôle" />
                            <Select
                                selectedKey={data.role}
                                onSelectionChange={(key) => setData('role', key)}
                                items={roleItems}
                            >
                                {(item) => <Select.Item key={item.id}>{item.label}</Select.Item>}
                            </Select>
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href={route('admin.users')}
                                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                Annuler
                            </Link>
                            <PrimaryButton disabled={processing}>Créer</PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ article }) {
    const { data, setData, patch, processing, errors } = useForm({
        titre: article.titre,
        abstract: article.abstract,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('articles.update', article.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Modifier l'Article</h2>}>
            <Head title="Modifier un Article" />

            <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-lg bg-white p-6 shadow-sm">
                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <InputLabel htmlFor="titre" value="Titre de l'article" />
                            <TextInput
                                id="titre"
                                name="titre"
                                value={data.titre}
                                className="mt-1 block w-full"
                                onChange={(e) => setData('titre', e.target.value)}
                                required
                            />
                            <InputError message={errors.titre} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="abstract" value="Abstract (Résumé)" />
                            <textarea
                                id="abstract"
                                name="abstract"
                                value={data.abstract}
                                onChange={(e) => setData('abstract', e.target.value)}
                                rows={5}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                required
                            />
                            <InputError message={errors.abstract} className="mt-2" />
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href={route('articles.index')}
                                className="rounded-md border border-button-secondary-border bg-button-secondary-bg px-4 py-2 text-sm text-button-secondary-color hover:bg-button-secondary-hover-bg"
                            >
                                Annuler
                            </Link>
                            <PrimaryButton disabled={processing}>Enregistrer</PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

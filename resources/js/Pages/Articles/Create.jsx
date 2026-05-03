import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        titre: '',
        abstract: '',
        fichier_pdf: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('articles.store'));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Soumettre un Article</h2>}>
            <Head title="Soumettre un Article" />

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
                                placeholder="Entrez le résumé..."
                            />
                            <InputError message={errors.abstract} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="fichier_pdf" value="Fichier PDF" />
                            <input
                                id="fichier_pdf"
                                name="fichier_pdf"
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => setData('fichier_pdf', e.target.files[0])}
                                className="mt-1 block w-full text-sm text-gray-900"
                            />
                            <InputError message={errors.fichier_pdf} className="mt-2" />
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href={route('dashboard')}
                                className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                Annuler
                            </Link>
                            <PrimaryButton disabled={processing}>Soumettre l'article</PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

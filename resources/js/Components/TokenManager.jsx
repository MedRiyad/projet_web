import React, { useState, useEffect } from 'react';
import { Copy, Trash2, X } from 'lucide-react';

export default function TokenManager() {
    const [tokens, setTokens] = useState([]);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [copiedTokenId, setCopiedTokenId] = useState(null);
    
    const [formData, setFormData] = useState({
        role_name: 'auteur',
        uses_limit: '',
    });

    useEffect(() => {
        fetchTokens();
    }, []);

    const fetchTokens = async () => {
        try {
            const response = await fetch(route('admin.tokens'));
            const data = await response.json();
            setTokens(data.tokens);
        } catch (error) {
            console.error('Error fetching tokens:', error);
        } finally {
            setLoading(false);
        }
    };

    const createToken = async (e) => {
        e.preventDefault();
        setCreating(true);

        try {
            const response = await fetch(route('admin.tokens.create'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content,
                },
                body: JSON.stringify({
                    role_name: formData.role_name,
                    uses_limit: formData.uses_limit ? parseInt(formData.uses_limit) : null,
                }),
            });

            const data = await response.json();
            if (data.success) {
                setFormData({ role_name: 'auteur', uses_limit: '' });
                setShowCreateForm(false);
                fetchTokens();
            }
        } catch (error) {
            console.error('Error creating token:', error);
        } finally {
            setCreating(false);
        }
    };

    const copyToken = (token) => {
        navigator.clipboard.writeText(token);
        setCopiedTokenId(token);
        setTimeout(() => setCopiedTokenId(null), 2000);
    };

    const deactivateToken = async (tokenId) => {
        if (!confirm('Êtes-vous sûr de vouloir désactiver ce token?')) return;

        try {
            await fetch(route('admin.tokens.deactivate', tokenId), {
                method: 'POST',
                headers: {
                    'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content,
                },
            });
            fetchTokens();
        } catch (error) {
            console.error('Error deactivating token:', error);
        }
    };

    const deleteToken = async (tokenId) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce token?')) return;

        try {
            await fetch(route('admin.tokens.delete', tokenId), {
                method: 'DELETE',
                headers: {
                    'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content,
                },
            });
            fetchTokens();
        } catch (error) {
            console.error('Error deleting token:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Jetons d'inscription</h2>
                <button
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                    {showCreateForm ? 'Annuler' : '+ Nouveau jeton'}
                </button>
            </div>

            {showCreateForm && (
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                    <h3 className="mb-4 text-lg font-semibold text-slate-900">Créer un nouveau jeton</h3>
                    <form onSubmit={createToken} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700">Rôle</label>
                            <select
                                value={formData.role_name}
                                onChange={(e) => setFormData({ ...formData, role_name: e.target.value })}
                                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:ring-slate-500"
                            >
                                <option value="auteur">Auteur</option>
                                <option value="reviewer">Évaluateur (Reviewer)</option>
                                <option value="editeur">Éditeur</option>
                                <option value="admin">Admin</option>
                                <option value="viewer">Lecteur</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700">
                                Nombre d'utilisations (optionnel)
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={formData.uses_limit}
                                onChange={(e) => setFormData({ ...formData, uses_limit: e.target.value })}
                                placeholder="Laisser vide pour illimité"
                                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:ring-slate-500"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={creating}
                                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                            >
                                {creating ? 'Création...' : 'Créer le jeton'}
                            </button>
                        </div>

                        <p className="text-xs text-slate-500">
                            Les jetons expirent automatiquement après 12 heures.
                        </p>
                    </form>
                </div>
            )}

            {loading ? (
                <div className="text-center py-8">
                    <p className="text-slate-500">Chargement des jetons...</p>
                </div>
            ) : tokens.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <p className="text-slate-600">Aucun jeton créé</p>
                </div>
            ) : (
                <div className="overflow-hidden rounded-lg border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Rôle</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Jeton</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Utilisation</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Expire</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Statut</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                            {tokens.map((token) => (
                                <tr key={token.id}>
                                    <td className="px-4 py-3 text-sm font-medium text-slate-900">
                                        {token.role_name}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <code className="bg-slate-100 px-2 py-1 rounded text-xs font-mono">
                                                {token.token.slice(0, 8)}...
                                            </code>
                                            <button
                                                onClick={() => copyToken(token.token)}
                                                className="text-slate-500 hover:text-slate-700"
                                                title="Copier"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                            {copiedTokenId === token.token && (
                                                <span className="text-xs text-green-600">Copié!</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-slate-600">
                                        {token.used_count} / {token.uses_limit || '∞'}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-slate-600">
                                        {new Date(token.expires_at).toLocaleString('fr-FR')}
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                            token.is_valid
                                                ? 'bg-green-100 text-green-800'
                                                : token.is_expired
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                            {token.is_expired ? 'Expiré' : token.is_active ? 'Actif' : 'Désactivé'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <div className="flex gap-2">
                                            {token.is_active && !token.is_expired && (
                                                <button
                                                    onClick={() => deactivateToken(token.id)}
                                                    className="text-slate-500 hover:text-red-600"
                                                    title="Désactiver"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteToken(token.id)}
                                                className="text-slate-500 hover:text-red-600"
                                                title="Supprimer"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

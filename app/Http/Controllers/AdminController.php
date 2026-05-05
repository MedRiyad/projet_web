<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\User;
use Illuminate\Http\Request;
use App\Notifications\ArticleStatutChange;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    public function index(): Response
    {
        $articles      = Article::with('auteur', 'reviews', 'volume')->get();
        $totalArticles = Article::count();
        $acceptes      = Article::where('statut', 'accepte')->count();
        $enEvaluation  = Article::where('statut', 'en_evaluation')->count();
        $totalUsers    = User::count();
        $volumes       = \App\Models\Volume::orderBy('annee', 'desc')->get();
        $reviewers     = User::role('reviewer')->get();

        return Inertia::render('Admin/Index', [
            'articles'      => $articles,
            'totalArticles' => $totalArticles,
            'acceptes'      => $acceptes,
            'enEvaluation'  => $enEvaluation,
            'totalUsers'    => $totalUsers,
            'reviewers'     => $reviewers,
        ]);
    }

    public function decision(Request $request, Article $article)
    {
        $request->validate([
            'statut' => 'required|in:accepte,rejete,correction',
        ]);

        $article->update(['statut' => $request->statut]);

        $article->auteur->notify(new ArticleStatutChange($article));

        return redirect()->route('admin.index')
            ->with('success', 'Décision prise et auteur notifié !');
    }

    public function users(): Response
    {
        $users = User::with('roles')->get();

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function updateRole(Request $request, User $user)
    {
        $request->validate([
            'role' => 'required|in:admin,auteur,reviewer',
        ]);

        $user->syncRoles([$request->role]);

        return redirect()->route('admin.users')
            ->with('success', 'Rôle mis à jour !');
    }

    public function destroyUser(User $user)
    {
        $user->delete();

        return redirect()->route('admin.users')
            ->with('success', 'Utilisateur supprimé !');
    }

    public function createUser(): Response
    {
        return Inertia::render('Admin/UsersCreate');
    }

    public function storeUser(Request $request)
    {
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users',
            'password' => 'required|min:6',
            'role'     => 'required|in:admin,auteur,reviewer',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => bcrypt($request->password),
        ]);

        $user->assignRole($request->role);

        return redirect()->route('admin.users')
            ->with('success', 'Utilisateur créé avec succès !');
    }

    public function editUser(User $user): Response
    {
        return Inertia::render('Admin/UsersEdit', [
            'user' => $user,
        ]);
    }

    public function updateUser(Request $request, User $user)
    {
        $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
        ]);

        $user->update([
            'name'  => $request->name,
            'email' => $request->email,
        ]);

        return redirect()->route('admin.users')
            ->with('success', 'Utilisateur modifié avec succès !');
    }
}
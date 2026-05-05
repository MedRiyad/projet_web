<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\User;
use App\Notifications\ReviewerAssigned;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EditeurController extends Controller
{
    public function index(): Response
    {
        $articles  = Article::with('auteur')->get();
        $reviewers = User::role('reviewer')->get();

        return Inertia::render('Editeur/Index', [
            'articles'  => $articles,
            'reviewers' => $reviewers,
        ]);
    }

    public function assignReviewer(Request $request, Article $article)
    {
        $request->validate([
            'reviewer_id' => 'required|exists:users,id',
        ]);

        $article->reviews()->create([
            'user_id' => $request->reviewer_id,
        ]);

        $article->update(['statut' => 'en_evaluation']);

        $reviewer = User::find($request->reviewer_id);
        if ($reviewer) {
            $reviewer->notify(new ReviewerAssigned($article));
        }

        return redirect()->route('editeur.index')
            ->with('success', 'Reviewer assigné avec succès !');
    }
}
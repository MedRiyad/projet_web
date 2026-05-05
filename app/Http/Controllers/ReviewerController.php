<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Article;
use App\Notifications\ArticleStatutChange;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReviewerController extends Controller
{
    public function index(): Response
    {
        $reviews = Review::where('user_id', auth()->id())
                         ->with('article')
                         ->get();

        return Inertia::render('Reviewer/Index', [
            'reviews' => $reviews,
        ]);
    }

    public function evaluer(Request $request, Review $review)
    {
        $request->validate([
            'commentaire' => 'required|string',
            'decision'    => 'required|in:accepte,accepte_correction,rejete',
        ]);

        $review->update([
            'commentaire' => $request->commentaire,
            'decision'    => $request->decision,
        ]);

        $article = $review->article;
        $articleStatus = match ($request->decision) {
            'accepte' => 'accepte',
            'accepte_correction' => 'correction',
            'rejete' => 'rejete',
            default => $article->statut,
        };

        $article->update(['statut' => $articleStatus]);
        $article->auteur->notify(new ArticleStatutChange($article));

        return redirect()->route('reviewer.index')
            ->with('success', 'Évaluation soumise avec succès !');
    }
}
<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\User;
use App\Notifications\ArticleSubmitted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(): Response
    {
        $articles = Article::where('user_id', auth()->id())->get();

        return Inertia::render('Articles/Index', [
            'articles' => $articles,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Articles/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'titre'       => 'required|string|max:255',
            'abstract'    => 'required|string',
            'fichier_pdf' => 'required|mimes:pdf|max:10048',
        ]);

        $path = $request->file('fichier_pdf')->store('articles', 'public');

        $article = Article::create([
            'user_id'     => auth()->id(),
            'titre'       => $request->titre,
            'abstract'    => $request->abstract,
            'fichier_pdf' => $path,
            'statut'      => 'soumis',
        ]);

        Notification::send(User::role('admin')->get(), new ArticleSubmitted($article));

        return redirect()->route('articles.index')
            ->with('success', 'Article soumis avec succès !');
    }

    public function corriger(Request $request, Article $article)
    {
        $request->validate([
            'fichier_pdf' => 'required|mimes:pdf|max:10048',
        ]);

        $path = $request->file('fichier_pdf')->store('articles', 'public');

        $article->update([
            'fichier_pdf' => $path,
            'statut'      => 'en_evaluation',
        ]);

        return redirect()->route('articles.index')
            ->with('success', 'Version corrigée soumise avec succès !');
    }

    public function edit(Article $article): Response
    {
        return Inertia::render('Articles/Edit', [
            'article' => $article,
        ]);
    }

    public function update(Request $request, Article $article)
    {
        $request->validate([
            'titre'    => 'required|string|max:255',
            'abstract' => 'required|string',
        ]);

        $article->update([
            'titre'    => $request->titre,
            'abstract' => $request->abstract,
        ]);

        return redirect()->route('articles.index')
            ->with('success', 'Article modifié avec succès !');
    }
}
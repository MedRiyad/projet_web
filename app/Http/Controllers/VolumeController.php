<?php

namespace App\Http\Controllers;

use App\Models\Volume;
use App\Models\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VolumeController extends Controller
{
    public function index(): Response
    {
        $volumes = Volume::with('articles')
                         ->orderBy('annee', 'desc')
                         ->orderBy('numero', 'desc')
                         ->get();

        return Inertia::render('Volumes/Index', [
            'volumes' => $volumes,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'titre'  => 'required|string|max:255',
            'annee'  => 'required|integer|min:2000|max:2100',
            'numero' => 'required|integer|min:1',
        ]);

        Volume::create($request->only('titre', 'annee', 'numero'));

        return redirect()->route('volumes.index')
            ->with('success', 'Volume créé avec succès !');
    }

    public function destroy(Volume $volume)
    {
        $volume->delete();

        return redirect()->route('volumes.index')
            ->with('success', 'Volume supprimé !');
    }

    public function assignArticle(Request $request, Article $article)
    {
        $request->validate(['volume_id' => 'required|exists:volumes,id']);

        $article->update(['volume_id' => $request->volume_id]);

        return redirect()->route('volumes.index')
            ->with('success', 'Article assigné au volume !');
    }
}
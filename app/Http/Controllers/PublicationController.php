<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Volume;
use Inertia\Inertia;
use Inertia\Response;

class PublicationController extends Controller
{
    public function index(): Response
    {
        $volumes = Volume::orderBy('annee', 'desc')->get();
        $annees  = Article::where('statut', 'accepte')
                          ->selectRaw('YEAR(created_at) as annee')
                          ->distinct()
                          ->orderBy('annee', 'desc')
                          ->pluck('annee');

        $query = Article::where('statut', 'accepte')->with('auteur', 'volume');

        if (request('volume_id')) {
            $query->where('volume_id', request('volume_id'));
        }

        if (request('annee')) {
            $query->whereYear('created_at', request('annee'));
        }

        if (request('search')) {
            $query->where(function ($q) {
                $q->where('titre', 'like', '%' . request('search') . '%')
                  ->orWhere('abstract', 'like', '%' . request('search') . '%')
                  ->orWhereHas('auteur', function ($q2) {
                      $q2->where('name', 'like', '%' . request('search') . '%');
                  });
            });
        }

        $articles = $query->orderBy('created_at', 'desc')->get();

        return Inertia::render('Publication/Index', [
            'articles' => $articles,
            'volumes'  => $volumes,
            'annees'   => $annees,
            'filters'  => request()->only('volume_id', 'annee', 'search'),
        ]);
    }
}
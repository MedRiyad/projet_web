<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user          = auth()->user();
        $notifications = $user->unreadNotifications;

        if ($user->hasRole('admin')) {
            $totalArticles = \App\Models\Article::count();
            $acceptes      = \App\Models\Article::where('statut', 'accepte')->count();
            $enEvaluation  = \App\Models\Article::where('statut', 'en_evaluation')->count();
            $totalUsers    = \App\Models\User::count();

            // Heatmap data: articles created per day for last 365 days
            $heatmapData = \App\Models\Article::selectRaw('DATE(created_at) as date, COUNT(*) as count')
                ->where('created_at', '>=', now()->subDays(365))
                ->groupBy('date')
                ->orderBy('date')
                ->get()
                ->map(function ($item) {
                    return [
                        'date' => $item->date,
                        'count' => $item->count,
                    ];
                });

            return Inertia::render('Dashboards/Admin', [
                'totalArticles' => $totalArticles,
                'acceptes'      => $acceptes,
                'enEvaluation'  => $enEvaluation,
                'totalUsers'    => $totalUsers,
                'heatmapData'   => $heatmapData,
            ]);
        } elseif ($user->hasRole('reviewer') || $user->hasRole('editeur')) {
            $articles_a_evaluer     = \App\Models\Review::where('user_id', $user->id)->whereNull('decision')->count();
            $evaluations_terminées  = \App\Models\Review::where('user_id', $user->id)->whereNotNull('decision')->count();

            // Heatmap data: reviews submitted per day
            $heatmapData = \App\Models\Review::selectRaw('DATE(created_at) as date, COUNT(*) as count')
                ->where('created_at', '>=', now()->subDays(365))
                ->groupBy('date')
                ->orderBy('date')
                ->get()
                ->map(function ($item) {
                    return [
                        'date' => $item->date,
                        'count' => $item->count,
                    ];
                });

            return Inertia::render('Dashboards/Reviewer', [
                'articles_a_evaluer'    => $articles_a_evaluer,
                'evaluations_terminées' => $evaluations_terminées,
                'heatmapData'           => $heatmapData,
            ]);
        } else {
            $articleCount   = \App\Models\Article::where('user_id', $user->id)->count();
            $awaitingCount  = \App\Models\Article::where('user_id', $user->id)->where('statut', 'soumis')->count();
            $acceptedCount  = \App\Models\Article::where('user_id', $user->id)->where('statut', 'accepte')->count();

            // Heatmap data: articles submitted per day by user
            $heatmapData = \App\Models\Article::selectRaw('DATE(created_at) as date, COUNT(*) as count')
                ->where('user_id', $user->id)
                ->where('created_at', '>=', now()->subDays(365))
                ->groupBy('date')
                ->orderBy('date')
                ->get()
                ->map(function ($item) {
                    return [
                        'date' => $item->date,
                        'count' => $item->count,
                    ];
                });

            return Inertia::render('Dashboards/Auteur', [
                'articleCount'  => $articleCount,
                'awaitingCount' => $awaitingCount,
                'acceptedCount' => $acceptedCount,
                'notifications' => $notifications,
                'heatmapData'   => $heatmapData,
            ]);
        }
    }

    public function markAsRead()
    {
        auth()->user()->unreadNotifications->markAsRead();

        return redirect()->back();
    }
}
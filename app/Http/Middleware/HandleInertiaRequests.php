<?php

namespace App\Http\Middleware;

use App\Models\Article;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()?->load('roles'),
            ],
            'unreadNotificationsCount' => fn () => $request->user()?->unreadNotifications()->count() ?? 0,
            'pendingReviewCount' => fn () => $request->user() && $request->user()->hasAnyRole(['reviewer', 'editeur'])
                ? Review::where('user_id', $request->user()->id)->whereNull('decision')->count()
                : 0,
            'pendingAdminCount' => fn () => $request->user() && $request->user()->hasRole('admin')
                ? Article::where('statut', 'soumis')->count()
                : 0,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
